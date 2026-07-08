<?php
/**
 * Shared helpers for the Shiprocket Checkout (SRC) Catalog APIs.
 *
 * These endpoints are HOSTED BY US (on Hostinger) and CALLED BY SHIPROCKET to
 * sync our catalog. They read the public `products` collection straight from
 * Firestore's REST API (no key/login needed — `allow read: if true`) and return
 * JSON in the exact shape Shiprocket expects.
 *
 * No Shiprocket API key is used here — the catalog endpoints have no auth headers
 * per Shiprocket's docs. The API key + HMAC are only for the other direction
 * (checkout + webhooks), which is a separate, later step.
 */

// Block direct access to this include.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === '_shiprocket_lib.php') {
    http_response_code(404);
    exit;
}

// --- Firebase project config (public values, same as the web app) ---
const FIRESTORE_PROJECT_ID = 'aluune-56979';
const FIREBASE_API_KEY     = 'AIzaSyCnViqEpsAapWi3zx11pAwYBeECZS1KRrc';
const PRODUCTS_COLLECTION  = 'products';
const VENDOR               = 'Aluune';
const DEFAULT_LIMIT        = 100;
const MAX_LIMIT            = 250;

/** Send a JSON response and stop. */
function send_json($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/** GET a URL and decode JSON. Returns null on any network/HTTP error. */
function http_get_json($url) {
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 20,
            CURLOPT_HTTPHEADER     => ['Accept: application/json'],
        ]);
        $body = curl_exec($ch);
        $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($body === false || $code >= 400) {
            return null;
        }
        return json_decode($body, true);
    }
    // Fallback if cURL is unavailable.
    $ctx  = stream_context_create(['http' => ['timeout' => 20, 'header' => "Accept: application/json\r\n"]]);
    $body = @file_get_contents($url, false, $ctx);
    if ($body === false) {
        return null;
    }
    return json_decode($body, true);
}

/** Unwrap a single Firestore REST typed value into a plain PHP value. */
function firestore_value($v) {
    if (!is_array($v)) {
        return null;
    }
    if (array_key_exists('stringValue', $v))    return $v['stringValue'];
    if (array_key_exists('integerValue', $v))   return (int) $v['integerValue'];
    if (array_key_exists('doubleValue', $v))    return (float) $v['doubleValue'];
    if (array_key_exists('booleanValue', $v))   return (bool) $v['booleanValue'];
    if (array_key_exists('timestampValue', $v)) return $v['timestampValue'];
    if (array_key_exists('nullValue', $v))      return null;
    if (array_key_exists('arrayValue', $v)) {
        $out = [];
        foreach (($v['arrayValue']['values'] ?? []) as $item) {
            $out[] = firestore_value($item);
        }
        return $out;
    }
    if (array_key_exists('mapValue', $v)) {
        $out = [];
        foreach (($v['mapValue']['fields'] ?? []) as $k => $vv) {
            $out[$k] = firestore_value($vv);
        }
        return $out;
    }
    return null;
}

/** Turn one Firestore REST document into a flat assoc array (with `id`). */
function parse_firestore_doc($doc) {
    $name = $doc['name'] ?? '';
    $id   = $name !== '' ? substr($name, strrpos($name, '/') + 1) : '';
    $out  = ['id' => $id];
    foreach (($doc['fields'] ?? []) as $k => $v) {
        $out[$k] = firestore_value($v);
    }
    // Firestore keeps the create/update timestamps OUTSIDE `fields` (on the doc
    // itself). Shiprocket wants created_at / updated_at, so carry them through.
    // ISO-8601 like "2026-05-22T17:54:16.597103Z" — a valid Shopify date.
    $out['created_at'] = $doc['createTime'] ?? null;
    $out['updated_at'] = $doc['updateTime'] ?? null;
    return $out;
}

/**
 * Read ALL products from Firestore REST (follows pagination tokens).
 * Returns an array of products, or null on a hard fetch error.
 */
function firestore_fetch_all_products() {
    $base = 'https://firestore.googleapis.com/v1/projects/' . FIRESTORE_PROJECT_ID
        . '/databases/(default)/documents/' . PRODUCTS_COLLECTION
        . '?pageSize=300&key=' . FIREBASE_API_KEY;

    $all       = [];
    $pageToken = null;
    $isFirst   = true;

    do {
        $url  = $base . ($pageToken ? '&pageToken=' . urlencode($pageToken) : '');
        $resp = http_get_json($url);

        if ($resp === null) {
            // Could not reach Firestore at all -> treat as hard error only on first page.
            return $isFirst ? null : $all;
        }
        $isFirst = false;

        foreach (($resp['documents'] ?? []) as $doc) {
            $all[] = parse_firestore_doc($doc);
        }
        $pageToken = $resp['nextPageToken'] ?? null;
    } while ($pageToken);

    // Only send sellable products to Shiprocket. A ₹0 / unpriced product (e.g. an
    // unfinished "coming soon" draft) would break checkout, so it is excluded
    // until a real price is set. A priced coming-soon item is kept but shows as
    // out of stock (quantity 0, handled in to_shiprocket_product()).
    $sellable = [];
    foreach ($all as $p) {
        if ((float) ($p['price'] ?? 0) > 0) {
            $sellable[] = $p;
        }
    }
    return $sellable;
}

/**
 * Deterministic positive long-integer id from a string (Shiprocket needs
 * unique long-int ids, but our ids are slugs). 13 hex of sha1 = 52 bits,
 * fits safely in a 64-bit PHP int and stays stable across syncs.
 */
function numeric_id($s) {
    return (int) hexdec(substr(sha1((string) $s), 0, 13));
}

/** "Bulk Order" -> "bulk-order" */
function to_handle($s) {
    $s = strtolower(trim((string) $s));
    $s = preg_replace('/[^a-z0-9]+/', '-', $s);
    return trim($s, '-');
}

/** Map one Aluune product to Shiprocket's product shape (single variant). */
function to_shiprocket_product($p) {
    $slug      = $p['id'] ?? '';
    $productId = numeric_id($slug);
    $variantId = numeric_id($slug . '::variant');
    $price     = number_format((float) ($p['price'] ?? 0), 2, '.', '');
    $quantity  = !empty($p['comingSoon']) ? 0 : 9999;
    $createdAt = $p['created_at'] ?? null;
    $updatedAt = $p['updated_at'] ?? null;

    // The variant's option. Our products have a single size, so one "Size" option.
    $size         = trim((string) ($p['size'] ?? ''));
    $variantTitle = $size !== '' ? $size : 'Default Title';

    // compare_at_price = the original / MRP price, but ONLY when it is genuinely
    // higher than the selling price (otherwise Shopify/Shiprocket shows a fake
    // "discount"). Null when there is no real strike-through price.
    $compareAt = null;
    $orig = (float) ($p['originalPrice'] ?? 0);
    if ($orig > (float) ($p['price'] ?? 0)) {
        $compareAt = number_format($orig, 2, '.', '');
    }

    // Shopify-style `tags` is a single comma-separated string, not an array.
    $tags = '';
    if (!empty($p['tags']) && is_array($p['tags'])) {
        $tags = implode(', ', array_filter(array_map('strval', $p['tags']), 'strlen'));
    }

    // Product images -> Shopify image objects (with a positional id).
    $imagesIn = [];
    if (!empty($p['images']) && is_array($p['images'])) {
        $imagesIn = $p['images'];
    } elseif (!empty($p['image'])) {
        $imagesIn = [$p['image']];
    }
    $images = [];
    $pos    = 1;
    foreach ($imagesIn as $src) {
        if (!is_string($src) || $src === '') {
            continue;
        }
        $images[] = [
            'id'         => numeric_id($slug . '::img::' . $pos),
            'product_id' => $productId,
            'position'   => $pos,
            'src'        => $src,
            'created_at' => $createdAt,
            'updated_at' => $updatedAt,
        ];
        $pos++;
    }
    $mainImage = !empty($images) ? $images[0] : null;

    return [
        'id'           => $productId,
        'title'        => $p['name'] ?? '',
        // body_html is HTML in Shopify; our description is plain text, so wrap it.
        'body_html'    => isset($p['description']) && $p['description'] !== ''
            ? '<p>' . $p['description'] . '</p>'
            : '',
        'vendor'       => VENDOR,
        'product_type' => $p['category'] ?? '',
        'handle'       => $slug,
        'created_at'   => $createdAt,
        'updated_at'   => $updatedAt,
        'tags'         => $tags,
        // active = published & buyable; coming-soon drafts are not yet published.
        'status'       => !empty($p['comingSoon']) ? 'draft' : 'active',
        'options'      => [[
            'id'         => numeric_id($slug . '::option::size'),
            'product_id' => $productId,
            'name'       => 'Size',
            'position'   => 1,
            'values'     => [$variantTitle],
        ]],
        'variants'     => [[
            'id'                 => $variantId,
            'product_id'         => $productId,
            'title'              => $variantTitle,
            'price'              => $price,
            'compare_at_price'   => $compareAt,
            'sku'                => $slug,
            'taxable'            => true,
            'quantity'           => $quantity,
            'inventory_quantity' => $quantity,
            'option_values'      => [[
                'name'  => 'Size',
                'value' => $variantTitle,
            ]],
            'created_at'         => $createdAt,
            'updated_at'         => $updatedAt,
        ]],
        'image'        => $mainImage,
        'images'       => $images,
    ];
}

/** Build the collection list (one per distinct product category). */
function build_collections($products) {
    $byCategory = [];
    foreach ($products as $p) {
        $title = $p['category'] ?? 'Uncategorized';
        if ($title === '' || $title === null) {
            $title = 'Uncategorized';
        }
        if (!isset($byCategory[$title])) {
            // Represent the collection with its first product's image + date.
            $src = '';
            if (!empty($p['image']) && is_string($p['image'])) {
                $src = $p['image'];
            } elseif (!empty($p['images'][0]) && is_string($p['images'][0])) {
                $src = $p['images'][0];
            }
            $createdAt = $p['created_at'] ?? null;

            $byCategory[$title] = [
                'id'         => numeric_id('collection::' . $title),
                'title'      => $title,
                'handle'     => to_handle($title),
                'created_at' => $createdAt,
                // Shopify collection image is an object holding the src.
                'image'      => $src !== '' ? [
                    'src'        => $src,
                    'created_at' => $createdAt,
                ] : null,
            ];
        }
    }
    return array_values($byCategory);
}

/** Read & clamp ?page / ?limit query params. Returns [page, limit]. */
function get_pagination() {
    $page  = isset($_GET['page'])  ? (int) $_GET['page']  : 1;
    $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : DEFAULT_LIMIT;
    $page  = max(1, $page);
    $limit = max(1, min(MAX_LIMIT, $limit));
    return [$page, $limit];
}

/** Reject non-GET methods (handles CORS preflight). */
function require_get() {
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    if ($method !== 'GET') {
        send_json(['error' => 'Method Not Allowed. Use GET.'], 405);
    }
}
