const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreController('api::pick.pick', () => ({
  async find(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.find(ctx);
  },
}));
