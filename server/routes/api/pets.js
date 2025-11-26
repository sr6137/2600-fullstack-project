const express = require('express');
const router = express.Router();
const pets = require('../../Pets');

/**
 * @route GET /api/pets
 * @desc Retrieve all pet facts and tips
 */
router.get('/', (req, res) => res.json(pets));

module.exports = router;
