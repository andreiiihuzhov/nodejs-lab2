const client = require('./client');

const getHelloData = async () => {
    return await client.fetchHello();
};

module.exports = { getHelloData };