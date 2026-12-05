# Entretien PAC — version autonome

Version 89ef6a75dc, construite le 2026-12-04.

## Ce que c'est
Entretien PAC est la check-list d'entretien des pompes à chaleur air/eau, avec diagnostic et rapport PDF de clôture.
C'est la même application que dans Claude, mais elle s'ouvre à votre propre adresse, dans Chrome sur l'iPhone.
Une fois installée, elle fonctionne **sans réseau** : en chaufferie, en sous-sol, sans 4G.

Les valeurs de référence sont des ordres de grandeur : **la notice du constructeur prime**.

## Installer sur l'iPhone (iOS 16.4 ou plus)
1. Ouvrez l'adresse de l'application dans **Chrome**.
2. Touchez le bouton **Partager**, puis **Ajouter à l'écran d'accueil**.
3. Une icône « Entretien PAC » apparaît sur l'écran d'accueil.
4. Ouvrez-la une première fois avec du réseau. Dans ⚙ Paramètres, attendez la mention « Hors réseau prêt » : l'application peut alors servir sans connexion.

## Règle d'ouverture : toujours la même icône
**Ouvrez toujours l'application par l'icône de l'écran d'accueil.**
Les données (visite en cours, historique des machines, parc d'appareils, modèles) sont rangées sur le téléphone et rattachées à la façon d'ouvrir l'application. Ouverte par l'icône ou ouverte dans un onglet de Chrome, l'application ne voit pas les mêmes données.

## N° de série et visites récentes
- **Le n° de série est obligatoire** : c'est lui qui relie la visite à l'historique de la machine (valeurs N-1 de la visite suivante). Si la plaque est illisible, le bouton « Plaque illisible » crée un identifiant provisoire `PROV-…`, à remplacer par le vrai n° à la visite suivante.
- **Machine connue** : à la saisie d'un n° déjà vu (une liste de choix s'affiche dès 2 caractères), l'identification, le client et les mesures de la dernière visite (en N-1) sont rappelés ; aucune mesure n'est recopiée dans la nouvelle visite.
- **Rien ne se perd** : chaque visite est rangée dans ⚙ › **Visites récentes** (les 30 dernières), avec ou sans n° de série, à « Nouvelle visite » et à chaque PDF. Depuis cet écran : « Nouvelle visite sur cette machine », « Reprendre ou corriger cette visite », refaire son PDF, ou la supprimer.

## Sauvegarder et restaurer
Les données (visite en cours, visites récentes, historique, parc, modèles) ne quittent jamais le téléphone d'elles-mêmes. Pensez à les sauvegarder, par exemple une fois par semaine :
- ⚙ Paramètres → **Exporter une sauvegarde**. Un fichier `Entretien-PAC_sauvegarde_AAAA-MM-JJ.json` est proposé : enregistrez-le dans Fichiers ou envoyez-le par Mail.
- Pour restaurer, ou pour passer à un autre téléphone : ⚙ Paramètres → **Importer une sauvegarde**, choisissez le fichier, vérifiez l'aperçu, puis **Importer**.
  - L'historique, les visites récentes et le parc sont fusionnés.
  - Pour la visite en cours, vous choisissez : garder celle du téléphone (par défaut) ou la remplacer par celle du fichier.
- En cas d'erreur, **Annuler l'import** remet le téléphone dans l'état d'avant l'import.

## Mises à jour
Quand une nouvelle version est publiée, le bandeau **« Nouvelle version disponible — Recharger »** apparaît sous la barre du haut.
L'application ne se recharge jamais d'elle-même pendant une visite. Touchez **Recharger** au moment qui vous convient : les saisies sont conservées.

## Confidentialité
- Le serveur (GitHub Pages) ne fait que fournir les fichiers de l'application. **Aucune donnée client ni aucune saisie n'y est envoyée.**
- Il n'y a ni compte, ni mesure d'audience.
- Les données restent sur le téléphone et dans les sauvegardes que vous faites vous-même.
- Le nom du client est facultatif. Il reste sur le téléphone, avec la fiche de la machine, et dans vos sauvegardes. ⚙ permet de supprimer une machine et d'effacer tous les noms de clients.

## Contenu du dossier
| Fichier | Rôle |
|---|---|
| `index.html` | l'application |
| `jspdf.umd.min.js` | création du PDF (jsPDF 2.5.1, licence MIT : `licences/jsPDF-MIT.txt`) |
| `fonts/` | police Archivo (licence SIL OFL 1.1 : `fonts/OFL-Archivo.txt`) |
| `manifest.webmanifest`, `icons/` | installation sur l'écran d'accueil |
| `sw.js` | fonctionnement sans réseau et mises à jour |
| `.nojekyll` | publication telle quelle par GitHub Pages |

Ce dossier est produit par `tools/build_pages.py` à partir de `impl/index.html`. Ne le modifiez pas à la main : modifiez la source, puis reconstruisez.
