<?php
/**
 * Shiprocket Catalog API — Fetch Products by Collection
 * GET /api/fetch-products-by-collection.php?collection_id=<id>&page=1&limit=100
 *
 * collection_id is the numeric id returned by fetch-collections.php.
 */
require __DIR__ . '/_shiprocket_lib.php';

require_get();

$collectionId = isset($_GET['collection_id']) ? trim((string) $_GET['collection_id']) : '';
if ($collectionId === '') {
    send_json(['error' => 'Missing required query param: collection_id'], 400);
}

list($page, $limit) = get_pagination();

$all = firestore_fetch_all_products();
if ($all === null) {
    send_json(['error' => 'Failed to fetch products by collection'], 500);
}

// Map the incoming numeric collection_id back to its category title.
$match = null;
foreach (build_collections($all) as $c) {
    if ((string) $c['id'] === $collectionId) {
        $match = $c;
        break;
    }
}
if ($match === null) {
    send_json(['error' => "Unknown collection_id: $collectionId"], 404);
}

$inCollection = [];
foreach ($all as $p) {
    $cat = $p['category'] ?? 'Uncategorized';
    if ($cat === '' || $cat === null) {
        $cat = 'Uncategorized';
    }
    if ($cat === $match['title']) {
        $inCollection[] = to_shiprocket_product($p);
    }
}

$total = count($inCollection);
$items = array_slice($inCollection, ($page - 1) * $limit, $limit);

send_json([
    'data' => [
        'total'    => $total,
        'products' => array_values($items),
    ],
]);
