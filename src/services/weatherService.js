const axios = require('axios');
const config = require('../config/config');
const redisClient = require('../config/redis');

const getWeatherData = async (city) => {
  const normalizedCity = city.toLowerCase().trim();
  const cacheKey = `weather:${normalizedCity}`;

  const cachedData = await redisClient.get(cacheKey);
  if (cachedData) {
    console.log(`[CACHE HIT] Mengambil data '${city}' dari Redis Cache`);
    return {
      isCache: true,
      data: JSON.parse(cachedData)
    };
  }

  console.log(`[CACHE MISS] Mengambil data '${city}' dari Visual Crossing API`);
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}?unitGroup=metric&key=${config.WEATHER_API_KEY}&contentType=json`;

  const response = await axios.get(url);
  const rawData = response.data;
  const current = rawData.currentConditions;

  const transformedData = {
    city: rawData.address,
    temperature: current.temp,
    condition: current.conditions,
    humidity: current.humidity,
    windSpeed: current.windspeed
  };

  await redisClient.set(cacheKey, JSON.stringify(transformedData), {
    EX: config.CACHE_TTL
  });
  console.log(`[REDIS] Data '${cacheKey}' disimpan dengan TTL: ${config.CACHE_TTL} detik`);

  return {
    isCache: false,
    data: transformedData
  };
};

module.exports = { getWeatherData };