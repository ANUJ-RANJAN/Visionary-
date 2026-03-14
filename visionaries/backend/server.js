require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const scanRoute = require('./routes/scan');
const searchRoute = require('./routes/search');

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// routes
app.use('/scan', scanRoute);
app.use('/search', searchRoute);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});


const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running on port ${PORT}`);
});

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Shutting down server gracefully.');
    process.exit();
  });
});