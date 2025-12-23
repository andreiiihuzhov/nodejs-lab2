const express = require('express');
const router = express.Router();
// Зверніть увагу: ми деструктуризуємо { getHelloData }, бо в service.js ми експортували об'єкт
const { getHelloData } = require('./service'); 

router.get('/', async (req, res, next) => {
    try {
        const data = await getHelloData();
        res.send(data);
    } catch (error) {
        next(error);
    }
});

// КРИТИЧНО: експортуємо сам роутер, БЕЗ фігурних дужок
module.exports = router;