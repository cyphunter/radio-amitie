<?php
/**
 * EXEMPLE de configuration du formulaire de contact.
 *
 * À COPIER en « contact.secrets.php » et à déposer dans le dossier racine du site
 * sur OVH, À CÔTÉ de « contact.php ». Ce fichier NE doit PAS être commité ni
 * accessible publiquement (le .htaccess en bloque déjà l'accès HTTP).
 *
 * Étapes :
 *  1. Créez un compte sur https://resend.com (gratuit jusqu'à 3000 e-mails/mois).
 *  2. Vérifiez le domaine radio-amitie.com (DNS) pour pouvoir envoyer
 *     depuis « contact@radio-amitie.com ». Tant que ce n'est pas fait, laissez
 *     RA_MAIL_FROM sur « onboarding@resend.dev » (envoi de test uniquement).
 *  3. Générez une clé API et collez-la ci-dessous.
 */

define('RA_RESEND_KEY', 're_VOTRE_CLE_API_RESEND');
define('RA_MAIL_TO',    'contact@radio-amitie.com');   // destinataire des messages
define('RA_MAIL_FROM',  'Radio Amitié <onboarding@resend.dev>'); // expéditeur (domaine à vérifier)
