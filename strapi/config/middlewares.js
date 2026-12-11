module.exports = ({ env }) => {
  const allowed = new Set(env.array('CORS_ORIGINS', []));
  return [
    'strapi::logger',
    'strapi::errors',
    'strapi::security',
    {
      name: 'strapi::cors',
      config: {
        origin: (ctx) => {
          const origin = ctx.get('Origin');
          const local = env('NODE_ENV') !== 'production'
            && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
          return allowed.has(origin) || local ? origin : '';
        },
      },
    },
    'strapi::poweredBy',
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};
