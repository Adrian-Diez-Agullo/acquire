const express = require('express');
const router = express.Router();
const controller = require('../controllers/acquireController');

router.get('/health', controller.health);
router.post('/data', controller.acquireData); // <--- Aquí conectamos el POST

module.exports = router;