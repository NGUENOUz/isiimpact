# Configuration Systeme.io — ISI Impact

Tous les formulaires du site enregistrent le contact dans **Systeme.io** puis lui
ajoutent un **tag**. Les e-mails sont envoyés par les **automatisations
Systeme.io** déclenchées par ces tags.

> Systeme.io ne propose pas d'endpoint « envoyer un e-mail transactionnel »
> directement. La seule méthode fiable est : tag ajouté → automatisation →
> e-mail. C'est le fonctionnement implémenté dans le code.

## 1. Variables d'environnement

À définir dans Vercel (Production, Preview et Development) et, pour le local,
dans `.env.local` :

```env
SYSTEMEIO_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
# Optionnel (recommandé pour l'admin)
SUPABASE_SERVICE_ROLE_KEY=...
```

La clé Systeme.io se crée dans **Systeme.io → Paramètres → MCP & API keys →
Public API keys**.

## 2. Tags utilisés par le site

| Formulaire | Tag ajouté | Comportement |
| --- | --- | --- |
| Newsletter / « Me prévenir » | `Newsletter ISI Impact` | Ajouté une seule fois (pas de doublon) |
| Formulaire de contact | `Contact - Formulaire` | Retiré puis réajouté à chaque message |
| Réservation de rendez-vous | `Rendez-vous - Réservé` | Retiré puis réajouté à chaque réservation |
| Réservation (segmentation) | `RDV - {nom du service}` | Ajouté une seule fois |
| Webinaire | `Webinaire - Inscription` ou le tag configuré en base | Retiré puis réajouté |
| Guide gratuit / lead magnet | `Lead Magnet - Téléchargement` ou le tag configuré en base | Retiré puis réajouté |

Les tags « retiré puis réajouté » permettent de redéclencher l'automatisation
même si le contact avait déjà le tag (deuxième rendez-vous, nouveau message…).

## 3. Automatisations à créer dans Systeme.io

Pour chaque ligne ci-dessous : **Automations → Règles → Créer**, puis
`Déclencheur : Tag ajouté` → `Action : Envoyer un e-mail`.

### a. Newsletter

- Déclencheur : tag `Newsletter ISI Impact`
- Action : e-mail de bienvenue / confirmation d'inscription

### b. Formulaire de contact

- Déclencheur : tag `Contact - Formulaire`
- Action 1 : e-mail d'accusé de réception au contact
- Action 2 : e-mail de notification à l'équipe ISI Impact
  (`gehyisiimapct@gmail.com`) avec les champs :
  - `sujet_contact`
  - `message_contact`
  - `first_name`, `last_name`, `phone_number`

### c. Rendez-vous

- Déclencheur : tag `Rendez-vous - Réservé`
- Action : e-mail de confirmation au contact avec :
  - `service_souhaite`
  - `date_rendez_vous`
  - `heure_rendez_vous`
  - `fuseau_horaire`
  - `notes_objectif`

> Les champs personnalisés sont créés automatiquement par l'API lors de la
> première réservation s'ils n'existent pas.

### d. Webinaire

- Déclencheur : tag `Webinaire - Inscription` (ou le tag choisi dans l'admin)
- Action : e-mail de confirmation avec le lien de connexion au webinaire

### e. Guide gratuit / lead magnet

- Déclencheur : tag `Lead Magnet - Téléchargement`
- Action : e-mail contenant le lien de téléchargement du guide

## 4. Vérification

1. Envoyer le formulaire concerné sur le site.
2. Dans Systeme.io → Contacts, vérifier que le contact existe et porte le tag.
3. Vérifier que l'automatisation est **active**.
4. Vérifier les e-mails dans **Systeme.io → E-mails** et dans la boîte de
   réception (ainsi que les spams).

Si le formulaire affiche « service momentanément indisponible », la clé
`SYSTEMEIO_API_KEY` est absente ou invalide sur l'environnement concerné.
