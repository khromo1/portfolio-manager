const express = require('express');
const profileController = require('../controllers/profileController');
const validateProfile = require('../middleware/validateProfile');
const router = express.Router();

router.get('/', profileController.getAll);
router.get('/:id', profileController.getById );
router.post('/', validateProfile, profileController.create);
router.put('/:id', validateProfile, profileController.update);
router.delete('/:id', profileController.remove);
router.post('/', profileController.cube )
module.exports = router;