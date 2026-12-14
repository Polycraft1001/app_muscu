# 💪 app_muscu

App de musculation en **PWA** (site web installable sur l’écran d’accueil), au style **Liquid Glass**.

## Fonctionnalités (V1)

- **Séances types** : crée, modifie et colore tes séances (Push / Pull / Legs fournies en exemple)
- **Séance en cours** : note poids × reps, avec ta perf de la dernière fois affichée à côté de chaque série
- Valide ✓ sans rien taper pour **reprendre la perf précédente**
- **Minuteur de repos** automatique (vibration + bip), réglable de 60 s à 3 min
- **Records** 🏆 détectés automatiquement (1RM estimé, formule d’Epley)
- **Progrès** : courbes par exercice (1RM estimé, charge max, volume)
- **Historique** complet, groupé par mois
- Écran maintenu allumé pendant la séance, **fonctionne hors ligne**
- **Export / import** JSON pour sauvegarder tes données

## Mise en ligne (GitHub Pages)

1. Dans le repo : **Settings → Pages**
2. *Source* : **Deploy from a branch** → branche `main`, dossier `/ (root)` → **Save**
3. Après 1 à 2 minutes, l’app est en ligne : `https://polycraft1001.github.io/app_muscu/`

## Installer sur le téléphone

- **iPhone** : ouvre le lien dans **Safari** → bouton Partager → **Sur l’écran d’accueil**
- **Android** : ouvre le lien dans **Chrome** → menu ⋮ → **Installer l’application**

## Données

Tout est stocké **localement** sur ton téléphone (localStorage), rien n’est envoyé sur un serveur.
Fais un **export** de temps en temps (Accueil → Réglages) pour ne rien perdre.

## Stack

HTML + CSS + JavaScript sans dépendance ni étape de build : un seul `index.html`, un service worker (`sw.js`) et un manifest.

## Idées pour la suite

- Suivi du poids de corps et des mensurations
- Suggestions de progression (+2,5 kg)
- Calculateur de disques
- Notes par séance / par exercice
- Synchro cloud (Supabase)
