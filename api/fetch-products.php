<?php
/**
 * Shiprocket Catalog API — Fetch Products
 * GET /api/fetch-products.php?page=1&limit=100
 */
require __DIR__ . '/_shiprocket_lib.php';

require_get();
list($page, $limit) = get_pagination();

$all = firestore_fetch_all_products();
if ($all === null) {
    send_json(['error' => 'Failed to fetch products'], 500);
}

$mapped = array_map('to_shiprocket_product', $all);
$total  = count($mapped);
$items  = array_slice($mapped, ($page - 1) * $limit, $limit);

send_json([
    'data' => [
        'total'    => $total,
        'products' => array_values($items),
    ],
]);
