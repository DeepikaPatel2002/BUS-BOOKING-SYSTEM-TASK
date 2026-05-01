
const express = require('express');
const router = express.Router();

const busController = require('../controller/busController');

//POST /buses
router.post('/buses',busController.addBus);

//GET /buses available seats
router.get('/buses/available/:seats', busController.getAvailableBuses);

module.exports=router;