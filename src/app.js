require('dotenv').config();
const express = require('express');
const { getWeather } = require('./controllers/weatherController');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(rateLimiter);

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.get('/weather/:city', getWeather);

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});