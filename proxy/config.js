const convict = require('convict');
require('dotenv').config();

const config = convict({
    port: {
        format: 'port',
        default: 3001,
        env: 'PORT'
    },
    apiUrl: {
        format: String,
        default: 'http://localhost:3000',
        env: 'API_URL'
    }
});

config.validate({ allowed: 'strict' });

module.exports = config;