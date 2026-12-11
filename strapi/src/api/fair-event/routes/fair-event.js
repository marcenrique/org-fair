const { factories } = require('@strapi/strapi');

module.exports = factories.createCoreRouter('api::fair-event.fair-event', {
  only: ['find'],
});
