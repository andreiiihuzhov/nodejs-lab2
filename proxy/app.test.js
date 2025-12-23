const request = require('supertest');
const nock = require('nock');
const express = require('express');
const router = require('./routes'); // Підключаємо ваші маршрути

// Створюємо тестовий додаток, щоб не запускати реальний сервер
const app = express();
app.use('/', router);

describe('Proxy Server Tests', () => {

    it('GET / повинен повернути дані з API', async () => {
        // 1. "Мокаємо" (імітуємо) відповідь від API на порту 3000
        nock('http://localhost:3000')
            .get('/')
            .reply(200, 'Hello from Mocked API');

        // 2. Робимо запит до нашого Proxy
        const response = await request(app).get('/');

        // 3. Перевіряємо, чи Proxy повернув те, що віддав Mock
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello from Mocked API');
    });

    it('GET / повинен обробляти помилку, якщо API не відповідає', async () => {
        // Імітуємо помилку API
        nock('http://localhost:3000')
            .get('/')
            .replyWithError('API unavailable');

        const response = await request(app).get('/');

        // Очікуємо, що ваш роутер передав помилку далі (зазвичай Express повертає HTML з помилкою 500)
        expect(response.status).toBe(500);
    });
});