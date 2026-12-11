const { randomBytes } = require('node:crypto');
const { writeFileSync } = require('node:fs');
const { join } = require('node:path');

const secret = () => randomBytes(32).toString('hex');
const env = {
  APP_KEYS: [secret(), secret(), secret(), secret()].join(','),
  ADMIN_JWT_SECRET: secret(),
  API_TOKEN_SALT: secret(),
  TRANSFER_TOKEN_SALT: secret(),
  JWT_SECRET: secret(),
  ENCRYPTION_KEY: secret(),
};

try {
  writeFileSync(
    join(__dirname, '.env'),
    Object.entries(env).map(([key, value]) => `${key}=${value}\n`).join(''),
    { flag: 'wx' },
  );
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
}
