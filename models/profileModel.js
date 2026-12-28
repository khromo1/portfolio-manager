const profiles = [];
let nextId = 1;
const FIELDS = ['name', 'email', 'title', 'bio'];

function pickFields(data) {
    const result = {};
    for (const field of FIELDS) {
        const value = data[field];
        result[field] = typeof value === 'string' ? value.trim() : value;

    }
    return result;
}
function getAll() {
    return[...profiles];
}
function getById(id) {
    return profiles.find((profile) => profile.id === id);
}
function create(data) {
    const profile = {id: nextId++, ...pickFields(data)};
    profiles.push(profile);
    return profile;
}

function update (id, data) {
    const index = profiles.findIndex((profile) => profile.id === id);
    if (index === -1) return null;
    profiles[index] = {id, ...pickFields(data)};
    return profiles[index];
}

function remove(id) {
    const index = profiles.findIndex((profile) => profile.id === id);
    if (index === -1) return false;
    profiles.splice(index, 1);
    return true;
}



module.exports = {getAll, getById, create, update, remove};