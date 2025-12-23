const express = require('express');
const app = express();

// Це маршрут для головної сторінки
app.get('/', function (request, response) {
    response.send('<h1>Ура! Сервер працює!</h1>');
});

// Запуск сервера на порту 3000
app.listen(3000, function () {
    console.log('Сервер запущено! Перейдіть за посиланням: http://localhost:3000');
});