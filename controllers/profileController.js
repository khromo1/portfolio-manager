const ProfileModel = require('../models/profileModel');

function parsePositiveId(rawId) {
    if (!/^\d+$/.test(rawId)) {
        return null;
    }
    const id = Number(rawId);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function createHttpError(status, message) {
    const err = new Error(message);
    err.status = status;
    return err;
}

async function getAllProfiles(req, res, next) {
    try {
        const title = typeof req.query.title === 'string' ? req.query.title : undefined;
        const profiles = await ProfileModel.findAll(title);
        return res.status(200).json(profiles);
    } catch (err) {
        return next(err);
    }
}

async function getProfileById(req, res, next) {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) {
            return next(createHttpError(400, 'Invalid profile ID. It must be a positive integer.'));
        }

        const profile = await ProfileModel.findById(id);
        if (!profile) {
            return next(createHttpError(404, `Profile with ID ${id} not found.`));
        }

        return res.status(200).json(profile);
    } catch (err) {
        return next(err);
    }
}

async function createProfile(req, res, next) {
    try {
        const payload = req.validatedProfile || req.body;
        const created = await ProfileModel.create(payload);
        return res.status(201).json(created);
    } catch (err) {
        return next(err);
    }
}

async function updateProfile(req, res, next) {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) {
            return next(createHttpError(400, 'Invalid profile ID. It must be a positive integer.'));
        }

        const payload = req.validatedProfile || req.body;
        const updated = await ProfileModel.update(id, payload);
        if (!updated) {
            return next(createHttpError(404, `Profile with ID ${id} not found.`));
        }

        return res.status(200).json(updated);
    } catch (err) {
        return next(err);
    }
}

async function deleteProfile(req, res, next) {
    try {
        const id = parsePositiveId(req.params.id);
        if (!id) {
            return next(createHttpError(400, 'Invalid profile ID. It must be a positive integer.'));
        }

        const deleted = await ProfileModel.remove(id);
        if (!deleted) {
            return next(createHttpError(404, `Profile with ID ${id} not found.`));
        }

        return res.status(204).send();
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile,
};