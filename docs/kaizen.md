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

## 2026-12-04

### 1. Test CI : l’app s’ouvre hors ligne

**Avant.** Un test vérifiait que Sentry n’appelle pas `fetch` sans DSN. Rien ne prouvait que l’écran passe de l’attente au parcours quand le stockage local ne répond pas, ni que cette attente n’écrit pas la clé `pulaar:v1`.

**Après.** `screenForBoot` est la branche utilisée par l’écran racine. Le test fait pendre `getItem`, constate l’écran de repli, choisit « continuer hors ligne », puis l’écran principal. Les 10 leçons sont lisibles. `fetch` n’est pas appelé. `setItem` n’est pas appelé, donc une sauvegarde déjà sur l’appareil n’est pas réécrite.

**Fichiers.** `src/lib/offlineBoot.ts`, `src/lib/offlineBoot.test.mjs`, `src/app/_layout.tsx`, `package.json`.

**Tests.** `src/lib/offlineBoot.test.mjs`, lancé par `npm test` dans la CI.

La CI du 4 décembre refusait le commit tant que `expo install --check` voyait un retard : `expo` ~58.1.1, `@expo/metro-runtime` ~58.0.18, `expo-file-system` ~58.0.16, `expo-router` ~58.0.34. Ces quatre paquets sont alignés. React et React Native ne bougent pas. Pas de build.

### 2. Filtre de dialecte dans l’écran Apprendre

**Avant.** Les pastilles mélangeaient dialecte, uploads et contes. Le bouton du haut ouvrait toujours une leçon mauritanienne, même sur le filtre Gambie.

**Après.** Une rangée « Dialecte » : Tous · 10, Mauritanie · 10, Gambie · 0, à partir de `lesson.dialect`. La Gambie n’affiche aucune leçon et le bouton ne saute pas vers une leçon inventée. Uploads et Contes restent une seconde rangée. La clé `packFilter` ne change pas de nom.

**Fichiers.** `src/data/lessons.ts`, `src/data/lessons.dialect.test.mjs`, `src/app/(tabs)/index.tsx`, `src/i18n/strings.ts`.

**Tests.** `continueTarget('gambia')` est `null`. Mauritanie et Tous renvoient `pc-1`, puis `pc-2` si `pc-1` est maîtrisée. Aucune leçon `gm`.

### 3. Inventaire des items sans audio

**Avant.** On savait que les MP3 1–8 sont liés aux leçons entières, et que 9 et 10 n’ont pas d’enregistrement. La liste des mots sans fichier propre n’était pas écrite.

**Après.** `docs/audio-gaps.md` liste les 251 entrées. Aucune n’a d’audio à elle. 204 sont dans une leçon qui a un MP3 provisoire (leçons 1–8). 47 sont dans les leçons 9 et 10, sans enregistrement. Les 5 MP3 du 03.11.2026 restent sans leçon.

**Fichiers.** `docs/audio-gaps.md`, `src/data/lessons.ts` (`itemsWithoutItemAudio`), `src/data/audioGaps.test.mjs`.

**Tests.** Le test relit le document et exige une ligne par item.
