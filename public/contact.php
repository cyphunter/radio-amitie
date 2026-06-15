<?php
/**
 * Radio Amitié — réception du formulaire de contact (OVH mutualisé).
 * Relaie le message vers l'API Resend (clé serveur, jamais exposée au client).
 *
 * CONFIGURATION (2 options) :
 *  1) Créez un fichier « contact.secrets.php » À CÔTÉ de ce fichier :
 *       <?php
 *       define('RA_RESEND_KEY', 're_xxxxxxxxxxxxxxxxxxxx');
 *       define('RA_MAIL_TO',    'contact@radio-amitie.com');
 *       define('RA_MAIL_FROM',  'Radio Amitié <contact@radio-amitie.com>');
 *     (Le domaine de RA_MAIL_FROM doit être vérifié sur resend.com.)
 *  2) OU renseignez les constantes par défaut ci-dessous.
 *
 * Sécurité : honeypot, validation, anti-injection d'en-tête, longueur limitée.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// ─── Config par défaut (écrasée par contact.secrets.php si présent) ──────────
$RESEND_KEY = getenv('RESEND_API_KEY') ?: '';
$MAIL_TO    = 'contact@radio-amitie.com';
$MAIL_FROM  = 'Radio Amitié <onboarding@resend.dev>';

$secrets = __DIR__ . '/contact.secrets.php';
if (is_file($secrets)) {
    require $secrets;
    if (defined('RA_RESEND_KEY')) $RESEND_KEY = RA_RESEND_KEY;
    if (defined('RA_MAIL_TO'))    $MAIL_TO    = RA_MAIL_TO;
    if (defined('RA_MAIL_FROM'))  $MAIL_FROM  = RA_MAIL_FROM;
}

function out($code, $payload) {
    http_response_code($code);
    echo json_encode($payload);
    exit;
}
function clean($v, $max = 2000) {
    $v = is_string($v) ? trim($v) : '';
    return mb_substr($v, 0, $max);
}
// Supprime CR/LF → empêche l'injection d'en-têtes mail.
function oneLine($v, $max = 200) {
    return clean(preg_replace('/[\r\n]+/', ' ', $v), $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    out(405, ['ok' => false, 'error' => 'method']);
}

// Honeypot : si rempli → bot. On simule un succès (ne rien envoyer).
if (!empty($_POST['amitie_hp'])) {
    out(200, ['ok' => true]);
}

$firstName = oneLine($_POST['firstName'] ?? '', 80);
$name      = oneLine($_POST['name'] ?? '', 80);
$email     = oneLine($_POST['email'] ?? '', 160);
$phone     = oneLine($_POST['phone'] ?? '', 40);
$subject   = oneLine($_POST['subject'] ?? 'Prise de contact', 120);
$message   = clean($_POST['message'] ?? '', 5000);
$consent   = ($_POST['consent'] ?? '') === 'on' || ($_POST['consent'] ?? '') === 'true';

if (mb_strlen($firstName) < 2 || mb_strlen($name) < 2 || mb_strlen($message) < 10
    || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$consent) {
    out(422, ['ok' => false, 'error' => 'validation']);
}

if ($RESEND_KEY === '') {
    out(500, ['ok' => false, 'error' => 'config']);
}

$esc = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
$html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">'
  . '<h2 style="margin:0 0 12px">Nouveau message — Radio Amitié</h2>'
  . '<p><strong>Objet :</strong> ' . $esc($subject) . '</p>'
  . '<p><strong>De :</strong> ' . $esc($firstName) . ' ' . $esc($name) . '</p>'
  . '<p><strong>E-mail :</strong> ' . $esc($email) . '</p>'
  . ($phone ? '<p><strong>Téléphone :</strong> ' . $esc($phone) . '</p>' : '')
  . '<hr style="border:none;border-top:1px solid #ddd;margin:16px 0">'
  . '<p style="white-space:pre-wrap">' . nl2br($esc($message)) . '</p>'
  . '</div>';

$payload = json_encode([
    'from'     => $MAIL_FROM,
    'to'       => [$MAIL_TO],
    'reply_to' => $email,
    'subject'  => '[Site] ' . $subject . ' — ' . $firstName . ' ' . $name,
    'html'     => $html,
]);

$ch = curl_init('https://api.resend.com/emails');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_TIMEOUT        => 15,
    CURLOPT_HTTPHEADER     => [
        'Authorization: Bearer ' . $RESEND_KEY,
        'Content-Type: application/json',
    ],
]);
$resp = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status >= 200 && $status < 300) {
    out(200, ['ok' => true]);
}
out(502, ['ok' => false, 'error' => 'send']);
