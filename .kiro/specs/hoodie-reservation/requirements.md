# JSO Shop — Réservation / précommande du hoodie sans paiement

**Statut :** spécification fonctionnelle à implémenter.  
**Objectif :** permettre au public de réserver le hoodie JSO depuis la boutique du site, sans compte, sans connexion et sans paiement en ligne. La réservation est enregistrée en base et gérée par l’administration.

## Parcours client
1. Le visiteur ouvre la fiche du hoodie.
2. Il choisit une taille parmi T1–T6 et une quantité de 1 à 99.
3. Il renseigne son nom et son téléphone. Ville et mode de remise (retrait au club ou livraison à confirmer) sont proposés si nécessaire.
4. Il clique sur « Réserver maintenant ».
5. Le site affiche une confirmation et un numéro de réservation. Aucun compte n’est créé et aucun paiement n’est demandé.
6. Le règlement se fait à la remise du produit, selon les modalités communiquées par le club.

## Tailles du hoodie
- T1 : enfants 4–6 ans
- T2 : enfants 8–10 ans
- T3 : enfants 12–14 ans
- T4 : adultes 38–40 (M–L)
- T5 : adultes 42–44 (XL–XXL)
- T6 : adultes 46–48 (2XL–3XL)

## Exigences
- R1 — Réservation anonyme : la création de réservation est une API publique, sans rôle Fan/JWT, avec validation serveur et rate limiting anti-abus.
- R2 — Données minimales : enregistrer le nom, téléphone, taille, quantité, produit, prix affiché au moment de la réservation, statut, date et éventuelles notes de remise. Ne jamais collecter de données de carte bancaire.
- R3 — Validation : nom et téléphone obligatoires, taille limitée aux valeurs définies, quantité entière 1–99, produit actif et réservable. Rejeter les données invalides avec une erreur claire.
- R4 — Confirmation : répondre avec un identifiant public de réservation non devinable et afficher « réservation reçue, paiement à la remise ». Ne pas exposer les données personnelles dans l’URL.
- R5 — Administration : les rôles SuperAdmin, ClubAdmin et ShopManager peuvent lister, filtrer par statut, consulter les détails et faire évoluer le statut (Pending, Confirmed, Fulfilled, Cancelled). Chaque modification est auditée.
- R6 — Inventaire : la réservation ne doit pas être présentée comme une commande payée. Le club peut confirmer la disponibilité; toute réservation de stock doit être cohérente et éviter les quantités négatives.
- R7 — Confidentialité : limiter l’accès aux données client aux administrateurs autorisés, éviter les logs de téléphone, définir une durée de conservation et prévoir la suppression/anonymisation.
- R8 — UX : fiche produit mobile-friendly, sélection taille/quantité, formulaire rapide, bouton « Réserver maintenant », états loading/erreur/succès et aucun écran de login ni de paiement.

## Hors scope
Paiement en ligne, création de compte, checkout Fan JWT, intégration transporteur, paiement automatique, coupons et gestion multi-variantes de stock si le catalogue ne les supporte pas encore.

## Critères d’acceptation
Un visiteur non connecté réserve le hoodie, choisit taille et quantité, saisit nom/téléphone, obtient une confirmation; la réservation persiste en base; l’admin la voit et peut la confirmer/annuler/marquer remise; validation et rate limit testés; backend build, frontend lint/build et migration PostgreSQL validés.
