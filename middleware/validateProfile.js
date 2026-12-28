const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateProfile(req, res, next) {
    const errors = [];

    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const professionalTitle =
        typeof req.body?.professional_title === 'string' ? req.body.professional_title.trim() : '';
    const bio =
        req.body?.bio === undefined || req.body?.bio === null
            ? null
            : typeof req.body.bio === 'string'
                ? req.body.bio.trim()
                : '';

    if (!name) {
        errors.push('Field "name" is required and cannot be blank.');
    }
    if (!email) {
        errors.push('Field "email" is required and cannot be blank.');
    } else if (!EMAIL_REGEX.test(email)) {
        errors.push('Field "email" must be a valid email address.');
    }
    if (!professionalTitle) {
        errors.push('Field "professional_title" is required and cannot be blank.');
    }

    if (errors.length > 0) {
        const err = new Error(errors.join(' '));
        err.status = 400;
        return next(err);
    }

    req.validatedProfile = {
        name,
        email,
        professional_title: professionalTitle,
        bio,
    };

    return next();
}

module.exports = validateProfile;