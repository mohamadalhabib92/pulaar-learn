# Kaizen

Petites améliorations sûres sur `release/next`. On ne fusionne pas dans `main`. La progression locale (`pulaar:v1`) et les fonctionnalités restent.

## 2026-11-23

### 1. Versions natives Expo alignées sur le SDK

Le build 13 plantait au démarrage : `DYLD Symbol missing` entre ExpoFileSystem et ExpoModulesCore, quand le paquet JS ne correspondait pas au binaire du SDK.

**Avant.** `expo install --check` signalait 11 paquets en retard d’un correctif SDK 58, dont `expo-file-system` (~58.0.11 installé, ~58.0.14 attendu). Le test `scripts/native-deps.test.mjs` ne voyait pas cet écart : les versions installées restaient dans l’ancienne fourchette.

**Après.** Ces paquets sont montés aux versions attendues par le SDK 58.0.26 (`expo`, `expo-asset`, `expo-audio`, `expo-constants`, `expo-document-picker`, `expo-file-system`, `expo-font`, `expo-haptics`, `expo-linking`, `expo-router`, `expo-status-bar`). React et React Native ne bougent pas. La CI exécute `npx expo install --check` après `npm ci`. Le test unitaire compare toujours les versions installées à `bundledNativeModules.json`, et vérifie que `EventEmitter.eventRuntime` est là.

Hors ligne au démarrage : sans DSN Sentry, `initCrashReporting` et `captureException` n’appellent pas `fetch`. Sur le web, si `navigator.onLine` est faux, la police de repli n’est pas téléchargée ; l’écran s’ouvre quand même.

**Fichiers.** `package.json`, `package-lock.json`, `.github/workflows/pr-checks.yml`, `scripts/native-deps.test.mjs`, `src/lib/crash.offline.test.mjs`, `src/lib/fonts.tsx`.

**Tests.** `npm test` (modules natifs, `eventRuntime`, démarrage sans fetch) et `npx expo install --check`.

### 2. Dialecte sur chaque leçon

**Avant.** Les dix leçons s’affichaient toutes comme « Mauritanie » par un libellé fixe. Le filtre Gambie ne regardait pas les leçons. `provenanceForLesson` ignorait l’identifiant.

**Après.** Chaque leçon a `dialect: 'mr'`. Le filtre Mauritanie ne montre que `mr`, le filtre Gambie ne montre que `gm` (aucune leçon gambienne n’est inventée : le carton « fichiers absents » reste). « Tous » garde les dix leçons, titres et items inchangés. Le badge et la provenance lisent l’étiquette.

**Fichiers.** `src/data/lessons.ts`, `src/data/packs.ts`, `src/data/lessons.dialect.test.mjs`, `src/app/(tabs)/index.tsx`, `src/app/lesson/[id].tsx`.

**Tests.** `src/data/lessons.dialect.test.mjs` : 10 leçons, ids `pc-1`…`pc-10`, dialecte `mr`, 36 items pour la leçon 1, premier item `i`, filtre Gambie vide.

### 3. Derniers boutons visibles sur le web

**Avant.** Sur le web, la barre d’onglets recouvrait le bas de l’écran. Le dernier contrôle (par exemple « Voir la copie brute » dans Réglages) restait coincé dessous, même en fin de défilement (`paddingBottom` 48).

**Après.** Le défilement du web réserve 112 pt sous le contenu, au-dessus de la barre. Sur iOS et Android le retrait reste 48, la barre native ne recouvre pas la scène.

**Fichiers.** `src/components/ui.tsx`.

**Tests.** `npx tsc --noEmit`. Pas de test d’image : le changement est une marge.
