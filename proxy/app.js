const express = require('express');
const config = require('./config');
const router = require('./routes'); // Тут імпортуємо результат module.exports = router

const app = express();
const PORT = config.get('port');

// Підключаємо маршрути
// Якщо router тут буде undefined або об'єктом { router: ... }, app.use впаде з помилкою
app.use('/', router); 

// Обробка помилок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Сталася помилка на Proxy сервері!');
});

app.listen(PORT, () => {
    console.log(`Proxy server is running on http://localhost:${PORT}`);
});