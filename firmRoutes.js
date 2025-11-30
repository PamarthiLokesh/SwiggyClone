const express = require('express');
const firmController = require('../controllers/firmControllers');
const verifytoken = require('../middlewares/verifyToken');
const verifyToken = require('../middlewares/verifyToken');

const router = express.Router()

router.post('/add-firm', verifyToken, firmController.addFirm);

module.exports = router;