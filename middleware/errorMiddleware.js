function errorMiddleware(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'Invalid JSON format in request body.' });
    }

    if (err && err.code === '23505') {
        return res.status(409).json({
            error: 'A profile with this email address already exists.',
        });
    }

    if (err && err.status && err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({ error: err.message });
    }

    console.error('Internal Server Error:', err.message);
    return res.status(500).json({ error: 'Internal server error.' });
}

module.exports = errorMiddleware;