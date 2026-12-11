# Unit 7 CICT Org Fair

**Live site** — Add the confirmed GitHub Pages URL here once the first deployment succeeds.

## Unit 8 release

This project contains the CICT Org Fair Flutter app and the shared Strapi project under `strapi/`. The About screen displays 1.1.0 (build 2) from the platform package metadata.

1. Push this project to a public repository you own. Use GitHub Actions as the Pages source. Deploy the `strapi` subdirectory to Strapi Cloud using PostgreSQL and the environment values supplied by the hosting project. Check that `/api/fair-events` and `/api/picks` return published records. The bootstrap loads the Unit 7 seed content on a fresh database. Use Strapi Transfer if your local database contains changes that need to carry over.
2. Set `CORS_ORIGINS` on the Strapi host to the Pages origin, such as `https://YOUR-OWNER.github.io`, without the repository path. Set `CMS=strapi` and `CMS_URL` to the full HTTPS CMS origin in GitHub Actions repository variables. The bundled public list routes work without `CMS_TOKEN`.
3. Copy `cms.example.json` to `cms.json` for local builds and switch the address to the hosted HTTPS URL for phone testing. Check it with `git check-ignore -v cms.json`.
4. To sign Android, create the upload keystore outside the repository and add a local `android/key.properties` with `storeFile`, `storePassword`, `keyAlias`, and `keyPassword`. Escape backslashes or use forward slashes in the Windows path. Run `flutter build apk --release --dart-define-from-file=cms.json` and install `build/app/outputs/flutter-apk/app-release.apk`. Capture the keystore alias or public certificate fingerprint with passwords concealed.
5. For the CI evidence, use a branch and change only the widget label from `Cancelled` to `Canceled`. Capture the red PR check and failure, restore `Cancelled`, capture the green check, then merge and verify Pages deploys. For the CMS evidence, capture the published app before and after publishing a cancellation and a separate venue change.

Flutter reads fair events from a local Strapi 5 instance. The event collection contains eight published events across CSC, ITSO, Robotics and Pixel, plus one unpublished draft. Photo Walk is marked cancelled. Hour of Code takes place at WVSU Gym.

## Start Strapi

Use Node.js 24 LTS and npm. In the project folder, run:

```powershell
cd strapi
npm ci
node setup-env.cjs
npm run develop
```

Open `http://127.0.0.1:1337/admin` and create a local admin account when prompted. Under **Content Manager → Fair Event**, you can edit and publish entries. The first start seeds the demo records into SQLite. Later starts preserve your edits. The public route is `http://127.0.0.1:1337/api/fair-events` and returns published entries. In the course demo the server binds to the local machine.

## Start Flutter

Open a second terminal in the project folder and run:

```powershell
flutter pub get
Copy-Item cms.example.json cms.json
flutter run -d chrome --dart-define-from-file=cms.json
```

Open **What's On** for the events feed. Run `flutter run -d chrome` without the define file to use the built-in records. Leave `cms.json` and the Strapi `.env` out of Git.

## Verify

```powershell
flutter test test/events_test.dart test/strapi_source_test.dart
flutter test
```

With the live feed loaded, stop Strapi and tap **Refresh**. The last successful response stays visible with the offline banner. Restart Strapi and tap **Retry**. The app keeps the saved copy in memory for the current session.

