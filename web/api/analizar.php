<?php
// Intermediario entre el simulador y la API de análisis.
// La API no envía cabeceras CORS, así que el navegador no puede llamarla
// directo desde kanan.skaar.com.mx. Este archivo vive en el mismo dominio
// que la página y reenvía la petición tal cual.

const API_ENDPOINT = 'https://propuestaciudadana.xooktech.com/v1/analizar';
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_TEXT_CHARS = 4000;
const ALLOWED_TYPES = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function fail(int $status, string $detail): void
{
    http_response_code($status);
    echo json_encode(['detail' => $detail], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    fail(405, 'Usa POST.');
}

$fields = [];

$texto = isset($_POST['texto']) ? trim((string) $_POST['texto']) : '';
if ($texto !== '') {
    $fields['texto'] = mb_substr($texto, 0, MAX_TEXT_CHARS);
}

if (isset($_FILES['imagen']) && $_FILES['imagen']['error'] !== UPLOAD_ERR_NO_FILE) {
    $imagen = $_FILES['imagen'];
    if ($imagen['error'] !== UPLOAD_ERR_OK || $imagen['size'] > MAX_IMAGE_BYTES) {
        fail(400, 'La imagen debe pesar menos de 8 MB.');
    }
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($imagen['tmp_name']);
    if (!isset(ALLOWED_TYPES[$mime])) {
        fail(400, 'La imagen debe ser JPEG, PNG o WebP.');
    }
    $fields['imagen'] = new CURLFile($imagen['tmp_name'], $mime, 'captura.' . ALLOWED_TYPES[$mime]);
}

if (!$fields) {
    fail(400, 'Manda un texto o una imagen.');
}

$ch = curl_init(API_ENDPOINT);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $fields,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 45,
]);
$body = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($body === false || $status === 0) {
    fail(502, 'No hay conexión con el servicio de análisis.');
}

http_response_code($status);
echo $body;
