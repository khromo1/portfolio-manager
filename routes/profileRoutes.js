const express = require('express');
const validateProfile = require('../middleware/validateProfile');
const {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
} = require('../controllers/profileController');

const router = express.Router();

router.get('/', getAllProfiles);
router.get('/:id', getProfileById);
router.post('/', validateProfile, createProfile);
router.put('/:id', validateProfile, updateProfile);
router.delete('/:id', deleteProfile);

module.exports = router;