const axios = require('axios');
const config = require('./config');

const fetchHello = async () => {
    // Отримуємо URL з конфігу
    const url = config.get('apiUrl');
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Помилка axios:', error.message);
        throw error;
    }
};

module.exports = { fetchHello };