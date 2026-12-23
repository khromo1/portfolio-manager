const REQUIRE_FIELDS = ['name', 'email', 'title', 'bio'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
    const body = req.body || {};
    const errors = [];

    for (const field of REQUIRE_FIELDS) {
        const value = body[field];
        if (typeof value !== 'string' || value.trim() === '') {
            errors.push(`${field} is required and has to be a string`);
        }
    }

    if (typeof body.email === 'string' && body.email.trim() !== '' && !EMAIL_PATTERN.test(body.email.trim())) {
        errors.push('email must be a valid email address');
    }

    if (errors.length > 0) {
        return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    next();
}

module.exports = validateProfile;