const envConfig = {
  baseUrl: process.env.BASE_URL || 'https://automationintesting.online',
  apiPrefix: process.env.API_PREFIX || '/api',
  apiVersion: process.env.API_VERSION || 'v1',
  credentials: {
    username: process.env.API_USERNAME || 'admin',
    password: process.env.API_PASSWORD || 'password',
  },
};

module.exports = { envConfig };