
const express = require('express');
const router = express.Router();

const userController= require('../controller/userController');

router.post('/users',userController.addUser);
router.get('/users',userController.getUsers);

module.exports = router;