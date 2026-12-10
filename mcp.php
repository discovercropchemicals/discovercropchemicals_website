<?php
declare(strict_types=1);

/** Read-only Streamable HTTP MCP endpoint for public website information. */
const MCP_PROTOCOL_VERSION = '2025-06-18';
const SITE_URL = 'https://discovercropchemicals.in';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('Access-Control-Expose-Headers: Mcp-Protocol-Version');
header('Cache-Control: no-store');
header('Vary: Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    http_response_code(405);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Use POST for MCP JSON-RPC requests.']);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Mcp-Protocol-Version: ' . MCP_PROTOCOL_VERSION);

function sendJsonRpc(array $body, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function rpcError(mixed $id, int $code, string $message): never
{
    sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}

function loadProducts(): array
{
    $file = __DIR__ . '/data/products.json';
    $data = json_decode((string) file_get_contents($file), true);
    return is_array($data) ? $data : [];
}

function companyProfile(): array
{
    return [
        'name' => 'Discover Crop Chemicals',
        'website' => SITE_URL . '/',
        'description' => 'Agricultural company supplying crop protection and plant health products to agricultural partners.',
        'location' => 'Rajkot, Gujarat, India',
        'address' => 'R.S. No. 46/2, Plot No. 22/B-1 & 22/A, Opp. Khodiyar Hotel, Gondal Road, Kangashiyali, Rajkot, District Rajkot, Gujarat 360022, India',
        'telephone' => '+91 99042 41695',
        'email' => 'discovercropchemicals@gmail.com',
        'instagram' => 'https://www.instagram.com/discovercropchemicals/',
        'serviceAreas' => 'India except Jammu & Kashmir, Punjab, Goa, Odisha, and Jharkhand',
        'productCategories' => ['Insecticides', 'Fungicides', 'Herbicides', 'Plant Growth Regulators'],
        'availabilityNote' => 'Product-specific availability, registrations, approved uses, and permissions may vary. Follow current product labels and confirm details with the company.'
    ];
}

function toolDefinitions(): array
{
    return [
        [
            'name' => 'get_company_profile',
            'title' => 'Get company profile',
            'description' => 'Read public company contact, location, product categories, and service-area information.',
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false]
        ],
        [
            'name' => 'list_products',
            'title' => 'List products',
            'description' => 'List public catalogue products by brand, category, and formulation. Does not provide application advice.',
            'inputSchema' => [
                'type' => 'object',
            'properties' => ['category' => ['type' => 'string', 'enum' => ['All', 'Insecticides', 'Fungicides', 'Herbicides', 'PGR']]],
                'additionalProperties' => false
            ]
        ]
    ];
}

function resourceList(): array
{
    return [
        ['name' => 'server-card', 'title' => 'MCP Server Card', 'uri' => 'mcp://server-card.json', 'description' => 'This server\'s public discovery card.', 'mimeType' => 'application/json'],
        ['name' => 'company-profile', 'title' => 'Company profile', 'uri' => 'discover://company/profile', 'description' => 'Public business profile, contact information, and service-area summary.', 'mimeType' => 'application/json'],
        ['name' => 'product-catalogue', 'title' => 'Product catalogue', 'uri' => 'discover://catalog/products', 'description' => 'Public product names, categories, and formulations.', 'mimeType' => 'application/json']
    ];
}

$raw = file_get_contents('php://input');
$request = json_decode((string) $raw, true);
if (!is_array($request) || array_is_list($request) || !isset($request['jsonrpc'], $request['method']) || $request['jsonrpc'] !== '2.0' || !is_string($request['method'])) {
    rpcError(null, -32600, 'Invalid JSON-RPC request.');
}

$method = $request['method'];
$id = $request['id'] ?? null;
$params = is_array($request['params'] ?? null) ? $request['params'] : [];

if (str_starts_with($method, 'notifications/')) {
    http_response_code(202);
    exit;
}
if (!array_key_exists('id', $request)) {
    rpcError(null, -32600, 'Requests must include an id.');
}

switch ($method) {
    case 'initialize':
        $requested = $params['protocolVersion'] ?? MCP_PROTOCOL_VERSION;
        $version = in_array($requested, ['2025-06-18', '2025-03-26', '2024-11-05'], true) ? $requested : MCP_PROTOCOL_VERSION;
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => [
            'protocolVersion' => $version,
            'capabilities' => ['tools' => new stdClass(), 'resources' => new stdClass()],
            'serverInfo' => ['name' => 'discover-crop-chemicals', 'title' => 'Discover Crop Chemicals', 'version' => '1.0.0'],
            'instructions' => 'Read-only access to public company profile and product catalogue. Confirm product-specific availability and permissions with the company.'
        ]]);

    case 'ping':
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()]);

    case 'tools/list':
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => toolDefinitions()]]);

    case 'resources/list':
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['resources' => resourceList()]]);

    case 'resources/read':
        $uri = $params['uri'] ?? '';
        if ($uri === 'mcp://server-card.json') {
            $contents = json_decode((string) file_get_contents(__DIR__ . '/.well-known/mcp/server-card.json'), true);
        } elseif ($uri === 'discover://company/profile') {
            $contents = companyProfile();
        } elseif ($uri === 'discover://catalog/products') {
            $contents = loadProducts();
        } else {
            rpcError($id, -32002, 'Resource not found.');
        }
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['contents' => [[
            'uri' => $uri,
            'mimeType' => 'application/json',
            'text' => json_encode($contents, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ]]]]);

    case 'tools/call':
        $name = $params['name'] ?? '';
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        if ($name === 'get_company_profile') {
            $result = companyProfile();
        } elseif ($name === 'list_products') {
            $category = $args['category'] ?? 'All';
            $valid = ['All', 'Insecticides', 'Fungicides', 'Herbicides', 'PGR'];
            if (!in_array($category, $valid, true)) {
                $result = ['error' => 'Unknown category. Choose one of the published categories.'];
            } else {
                $all = loadProducts();
                $result = $category === 'All' ? $all : array_values(array_filter($all, static fn(array $item): bool => $item['category'] === $category));
            }
        } else {
            sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['content' => [['type' => 'text', 'text' => 'Unknown tool.']], 'isError' => true]]);
        }
        sendJsonRpc(['jsonrpc' => '2.0', 'id' => $id, 'result' => ['content' => [[
            'type' => 'text',
            'text' => json_encode($result, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
        ]]]]);

    default:
        rpcError($id, -32601, 'Method not found.');
}
