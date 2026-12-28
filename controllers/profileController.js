const profileModel = require('../models/profileModel');

function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}
function invalidId(res) {
    return res.status(400).json({error: 'Profile id only integers > 0'});

}
function notFound(res, id) {
    return res.status(404).json({error: `Profile with id ${id} not found`});

}
function getAll(req, res) {
    res.json(profileModel.getAll());
}

function getById(req, res) {
    const id = parseId(req.params.id);
    if (id === null) return invalidId(res);
    const profile = profileModel.getById(id);
    if (!profile) return notFound(res);
    res.json(profile);
}
function create(req, res) {
    const profile = profileModel.create(req.body);
    res.status(201).json(profile);
}
function update(req, res) {
    const id = parseId(req.params.id);
    if (id === null) return invalidId(res);
    const profile = profileModel.update(id, req.body);
    if (!profile) return notFound(res, id);
    res.json(profile);
}

function remove(req, res) {
    const id = parseId(req.params.id);
    if (id === null) return invalidId(res);
    const deleted = profileModel.remove(id, req.body);
    if (!deleted) return notFound(res, id);
    res.json({message: `{Profile with id ${id} deleted`})
}


function cube(num) {
    const num = Number(num);
    return Number.isInteger(num)**3;
}
module.exports = {getAll, getById, create, update, remove, cube}