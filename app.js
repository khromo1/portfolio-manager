const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');
const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.get('/api/test-error', () => {
  throw new Error('Test error');
});

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON in request body' });
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }

  res.status(status).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
