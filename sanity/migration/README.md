# Strapi to Sanity migration

## Inventory and mapping

The local Strapi 5 SQLite database currently contains eight published `fair-event` documents, four published `pick` documents, and one unpublished `fair-event` draft. The database has no locale values or media fields. The app reads fair events; picks are retained because they are part of the Strapi content model.

| Strapi type | Sanity type | Mapping |
| --- | --- | --- |
| `fair-event` | `fairEvent` | `document_id` becomes part of a stable, dot-free Sanity `_id`; event fields keep their names; `starts_at` becomes ISO datetime; source identifiers go in `migration`. |
| `pick` | `pick` | `document_id` becomes part of a stable, dot-free Sanity `_id`; scalar fields keep their meaning; source identifiers go in `migration`. |

Only published records are exported. The unpublished event draft is intentionally excluded. IDs must not contain periods: Sanity excludes dotted IDs from unauthenticated public dataset reads. This snapshot is from the local SQLite database; it cannot prove whether a separately hosted Strapi database has diverged.

## Extract and transform

From the repository root, run:

```powershell
node strapi/scripts/export-to-sanity.cjs
```

The read-only exporter selects only the content fields above. It writes a raw snapshot to `sanity/migration/extracted/strapi.json` and deterministic import documents to `sanity/migration/transformed/strapi-import.ndjson`. Both outputs are ignored by Git.

## Import checkpoint

After reviewing the generated counts and sample documents, sign in to Sanity CLI, install the Studio dependencies, and import explicitly to project `1hz4pu36` and dataset `production`:

```powershell
cd sanity
npm install
npx sanity datasets import migration/transformed/strapi-import.ndjson production --project 1hz4pu36 --replace
```

The import is intentionally not run by the exporter. It writes to the shared Sanity dataset. `--replace` makes reruns converge for these stable document IDs; it does not delete other dataset documents. If IDs change, remove the old documents explicitly after verifying the newly imported documents are readable.

## Validation and cutover

Before switching production traffic, compare source and target counts (8 events and 4 picks from the inspected local database), inspect representative events and picks in Studio, confirm draft exclusion, and query the public event feed. Update the GitHub Actions variables to `CMS=sanity`, `CMS_PROJECT=1hz4pu36`, and `CMS_DATASET=production`, then verify the deployed site. Keep Strapi available until the hosted source is reconciled and the Sanity feed is confirmed.
