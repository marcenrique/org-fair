const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreController('api::fair-event.fair-event', () => ({
  async find(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.find(ctx);
  },
}));
