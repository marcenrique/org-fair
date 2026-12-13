# CICT Org Fair

**Live site** [CICT Org Fair](https://marcenrique.github.io/org-fair/)

The Flutter app now reads events from Sanity. The Sanity Studio and content schemas live in `sanity/`; the Strapi project remains in `strapi/` as the source for the one-time content migration until cutover is verified.

## Sanity project

- Project ID: `1hz4pu36`
- Dataset: `production`
- Studio schemas: `fairEvent` and `pick`
- The app queries published `fairEvent` documents through Sanity's CDN API. Use a public dataset so the app needs no embedded token.

Sanity allows `http://localhost:3333` for local Studio development by default. For browser builds of the Flutter app, add the exact local origin printed by `flutter run` and the Pages origin under **Sanity Manage → API → CORS origins**, with credentials disabled:

- `http://localhost:<Flutter development port>` for local Flutter web
- `https://marcenrique.github.io` for the deployed Pages site

Sanity CORS changes affect the shared project and are not applied by this repository. Add only the origins you use.

## Run the Studio

Use Node.js 22.21 or later and npm:

```powershell
cd sanity
npm install
npm run dev
```

The Studio opens at `http://localhost:3333`. Sign in with an account that has access to project `1hz4pu36`.

## Migrate published Strapi content

The local Strapi SQLite source currently has eight published events, four published picks, and one unpublished event. The migration includes the published records only. It does not use any admin, API-token, or user tables.

From the repository root, extract and transform the local database:

```powershell
node strapi/scripts/export-to-sanity.cjs
```

Review the inventory and import mapping in [sanity/migration/README.md](sanity/migration/README.md). The generated snapshot and import file are gitignored. The import command is documented there and must be run from `sanity/` after signing in to Sanity CLI. It writes to the shared `production` dataset, so review the generated documents before running it.

## Run the Flutter app

The example config already targets project `1hz4pu36` and dataset `production`:

```powershell
flutter pub get
Copy-Item cms.example.json cms.json
flutter run -d chrome --dart-define-from-file=cms.json
```

Open **What's On** to see the Sanity event feed. Running `flutter run -d chrome` without the config uses the built-in sample events. `cms.json` is ignored by Git.

For GitHub Pages deployment, set repository variables `CMS=sanity`, `CMS_PROJECT=1hz4pu36`, and `CMS_DATASET=production`. The workflow builds the Flutter app when `CMS` is set. No CMS token is needed for a public dataset.

## Android release

Create the signing keystore outside the repository and add a local `android/key.properties` with `storeFile`, `storePassword`, `keyAlias`, and `keyPassword`. Run:

```powershell
flutter build apk --release --dart-define-from-file=cms.json
```

The APK is at `build/app/outputs/flutter-apk/app-release.apk`.

## Strapi source

The `strapi/` folder is retained for reproducible export and rollback until Sanity content counts, representative documents, browser access, and Pages deployment are confirmed. Its local SQLite database and `.env` are ignored by Git.
