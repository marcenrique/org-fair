const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

const databasePath = path.join(__dirname, '..', '.tmp', 'data.db');
const outputRoot = path.join(__dirname, '..', '..', 'sanity', 'migration');
const extractedPath = path.join(outputRoot, 'extracted', 'strapi.json');
const transformedPath = path.join(outputRoot, 'transformed', 'strapi-import.ndjson');

if (!fs.existsSync(databasePath)) {
  throw new Error(`Strapi SQLite database not found: ${databasePath}`);
}

const db = new Database(databasePath, {readonly: true, fileMustExist: true});
try {
  const events = db.prepare(`
    SELECT DISTINCT document_id AS documentId, title, org_id AS orgId,
      starts_at AS startsAt, venue, description, cancelled
    FROM fair_events
    WHERE published_at IS NOT NULL AND locale IS NULL
    ORDER BY starts_at ASC
  `).all();
  const picks = db.prepare(`
    SELECT DISTINCT document_id AS documentId, title, kind,
      external_id AS externalId, note
    FROM picks
    WHERE published_at IS NOT NULL AND locale IS NULL
    ORDER BY title ASC
  `).all();

  const documents = [
    ...events.map((event) => ({
      _id: `strapi-fair-event-${event.documentId}`,
      _type: 'fairEvent',
      title: event.title,
      orgId: event.orgId,
      startsAt: new Date(event.startsAt).toISOString(),
      venue: event.venue,
      ...(event.description == null ? {} : {description: event.description}),
      cancelled: Boolean(event.cancelled),
      migration: {
        sourceSystem: 'strapi',
        sourceId: event.documentId,
        sourceType: 'fair-event',
      },
    })),
    ...picks.map((pick) => ({
      _id: `strapi-pick-${pick.documentId}`,
      _type: 'pick',
      title: pick.title,
      kind: pick.kind,
      externalId: pick.externalId,
      note: pick.note,
      migration: {
        sourceSystem: 'strapi',
        sourceId: pick.documentId,
        sourceType: 'pick',
      },
    })),
  ];
  const dottedDocument = documents.find(({_id}) => _id.includes('.'));
  if (dottedDocument) {
    throw new Error(`Sanity document IDs must not contain periods: ${dottedDocument._id}`);
  }

  fs.mkdirSync(path.dirname(extractedPath), {recursive: true});
  fs.mkdirSync(path.dirname(transformedPath), {recursive: true});
  fs.writeFileSync(
    extractedPath,
    `${JSON.stringify({source: 'strapi', events, picks}, null, 2)}\n`,
    'utf8',
  );
  fs.writeFileSync(
    transformedPath,
    `${documents.map((document) => JSON.stringify(document)).join('\n')}\n`,
    'utf8',
  );

  console.log(`Exported ${events.length} published events and ${picks.length} published picks.`);
  console.log(`Snapshot: ${path.relative(process.cwd(), extractedPath)}`);
  console.log(`Sanity NDJSON: ${path.relative(process.cwd(), transformedPath)}`);
} finally {
  db.close();
}
