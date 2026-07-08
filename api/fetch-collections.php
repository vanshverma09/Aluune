<?php
/**
 * Shiprocket Catalog API — Fetch Collections
 * GET /api/fetch-collections.php?page=1&limit=100
 *
 * Collections = the distinct product categories (Sunscreen, Moisturizer, ...).
 */
require __DIR__ . '/_shiprocket_lib.php';

require_get();
list($page, $limit) = get_pagination();

$all = firestore_fetch_all_products();
if ($all === null) {
    send_json(['error' => 'Failed to fetch collections'], 500);
}

$collections = build_collections($all);
$total       = count($collections);
$items       = array_slice($collections, ($page - 1) * $limit, $limit);

send_json([
    'data' => [
        'total'       => $total,
        'collections' => array_values($items),
    ],
]);
