# Weather API Wrapper Service

Penyedia layanan API Wrapper cuaca berbasis **Node.js** dan **Express.js** yang terintegrasi dengan **Visual Crossing Weather API**, dilengkapi sistem *in-memory caching* **Redis**, *rate limiting*, validasi input defensif, serta penanganan error terstruktur[cite: 9].

## Live Deployment

- **Base URL:** `https://weather-api-wrapper-xxxx.onrender.com`
- **Health Check:** `https://weather-api-wrapper-xxxx.onrender.com/health`
- **Sample Weather Endpoint:** `https://weather-api-wrapper-xxxx.onrender.com/weather/Jakarta`[cite: 44]

## Fitur Utama

- **Weather Data Wrapping:** Mengambil data cuaca aktual dan mentransformasi format respons menjadi ringkas[cite: 9].
- **In-Memory Caching (Redis):** Mengoptimalkan performa respons dan menghemat kuota pemanggilan API eksternal dengan TTL 12 jam[cite: 9].
- **Cache Status Header:** Menyediakan *custom HTTP header* `X-Cache` (`HIT` / `MISS`) untuk transparansi *caching*[cite: 9, 11].
- **Security & Rate Limiting:** Membatasi frekuensi *request* hingga 100 *request* per 15 menit per IP[cite: 9].
- **Defensive Input Validation:** Mencegah pemanggilan API eksternal dari input nama kota yang tidak valid[cite: 9].
- **Comprehensive Error Handling:** Penanganan error terstruktur sesuai *status code* HTTP standar[cite: 9].
- **Security Hardening & Observability:** Dilengkapi `helmet`, `cors` (metode `GET`), *deep health check* `/health`, serta *graceful shutdown* untuk sinyal `SIGINT` dan `SIGTERM`[cite: 32, 36, 40].

## Tech Stack

- **Runtime:** Node.js[cite: 9]
- **Framework:** Express.js[cite: 9]
- **HTTP Client:** Axios[cite: 9]
- **In-Memory Store:** Redis (lokal / Docker & Upstash Cloud Redis)[cite: 9, 19, 20]
- **Rate Limiter:** `express-rate-limit`[cite: 9]
- **Security Middleware:** `helmet`, `cors`[cite: 32]
- **Config Management:** `dotenv`[cite: 9]

## Prasyarat Sistem

- **Node.js** (v18+)[cite: 9, 17]
- **Redis** (Docker / WSL2 di lokal atau layanan *cloud* seperti Upstash)[cite: 9, 19, 20]
- **Git**[cite: 9]

## Panduan Instalasi Lokal

### 1. Clone Repositori

```bash
git clone [https://github.com/prismaaryadwi/weather-api-wrapper.git](https://github.com/prismaaryadwi/weather-api-wrapper.git)
cd weather-api-wrapper
```[cite: 9]

### 2. Install Dependencies

```bash
npm install
```[cite: 10]

### 3. Jalankan Redis Container

```bash
docker run -d --name redis-weather -p 6379:6379 redis:alpine
```[cite: 10]

### 4. Konfigurasi Environment Variables

Buat file `.env` di *root* folder proyek dan sesuaikan nilainya (jangan pernah menuliskan API Key asli ke dalam dokumentasi atau repositori Git)[cite: 10, 13]:

```env
PORT=3000
WEATHER_API_KEY=your_visual_crossing_api_key_here
REDIS_URL=redis://localhost:6379
CACHE_TTL=43200
```[cite: 10]

### 5. Jalankan Application Server

```bash
npm start
```[cite: 10]

## Environment Variables

- `PORT`: Port tempat server Express berjalan (default lokal `3000`; di *cloud* diatur dinamis oleh platform)[cite: 10, 16, 23].
- `WEATHER_API_KEY`: API Key akun Visual Crossing Weather API[cite: 10, 25].
- `REDIS_URL`: URL koneksi Redis (`redis://localhost:6379` untuk lokal atau `rediss://...` untuk Redis *cloud* dengan TLS)[cite: 10, 19, 20].
- `CACHE_TTL`: Waktu kedaluwarsa *cache* dalam detik (default `43200` detik = 12 jam)[cite: 9, 10, 46].

## Dokumentasi Endpoint API

### 1. Health Check

- **URL:** `GET /`
- **Response `200 OK`:**

```json
{
  "message": "Weather API is running"
}
```[cite: 11]

### 2. Deep Health Check

- **URL:** `GET /health`
- **Response `200 OK`:**

```json
{
  "status": "OK",
  "timestamp": "2026-11-26T00:00:00.000Z",
  "uptime": 45,
  "dependencies": {
    "redis": "connected"
  }
}
```[cite: 36, 37]

### 3. Get Weather by City

- **URL:** `GET /weather/:city`
- **Contoh:** `GET /weather/Jakarta`
- **Response Headers:** `X-Cache: HIT` atau `X-Cache: MISS`
- **Response `200 OK`:**

```json
{
  "city": "Jakarta",
  "temperature": 30.2,
  "condition": "Partly Cloudy",
  "humidity": 74.5,
  "windSpeed": 11.2
}
```[cite: 11, 12]

- **Error Response `400 Bad Request`:**

```json
{
  "error": true,
  "message": "Format nama kota tidak valid..."
}
```[cite: 12]

- **Error Response `404 Not Found`:**

```json
{
  "error": true,
  "message": "Kota 'xyz' tidak ditemukan"
}
```[cite: 12]
