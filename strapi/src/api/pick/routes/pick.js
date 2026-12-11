const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreRouter('api::pick.pick', {
  only: ['find'],
});
