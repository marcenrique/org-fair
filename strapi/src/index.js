const events = require('./seed-events.json');
const picks = require('./seed-picks.json');

const eventUid = 'api::fair-event.fair-event';
const pickUid = 'api::pick.pick';

module.exports = {
  async bootstrap({ strapi }) {
    const roles = strapi.db.query('plugin::users-permissions.role');
    const permissions = strapi.db.query('plugin::users-permissions.permission');
    const publicRole = await roles.findOne({ where: { type: 'public' } });

    for (const uid of [eventUid, pickUid]) {
      const lookup = { action: `${uid}.find`, role: publicRole.id };
      if (!(await permissions.findOne({ where: lookup }))) {
        await permissions.create({ data: lookup });
      }
    }

    const seedStore = strapi.store({ type: 'core', name: 'unit7' });
    if (!(await seedStore.get({ key: 'picksSeeded' }))) {
      const documents = strapi.documents(pickUid);
      for (const data of picks) {
        const existing = await documents.findFirst({
          status: 'draft',
          filters: { kind: data.kind, externalId: data.externalId },
        });
        if (!existing) {
          await documents.create({ data, status: 'published' });
        }
      }
      await seedStore.set({ key: 'picksSeeded', value: true });
    }

    if (await seedStore.get({ key: 'eventsSeeded' })) return;
    const documents = strapi.documents(eventUid);
    for (const { draft, ...data } of events) {
      const existing = await documents.findFirst({
        filters: { title: data.title, orgId: data.orgId },
      });
      if (!existing) {
        await documents.create({ data, status: draft ? 'draft' : 'published' });
      }
    }
    await seedStore.set({ key: 'eventsSeeded', value: true });
  },
};
