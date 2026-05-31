# Weather Mock Service API Documentation

All requests require a bearer authentication token in the `Authorization` header.

## Authentication
```http
Authorization: Bearer <your_api_key>
```

---

## 1. Get Current Weather
Retrieves the current weather configuration for a specified city.

- **URL**: `https://api.weather-service.mock/v1/current`
- **Method**: `GET`
- **Headers**:
  - `Authorization` (string, required): `Bearer <api_key>`
- **Query Parameters**:
  - `city` (string, required): The target city name.
  - `units` (string, optional): Units of measurement. Can be `metric` (default) or `imperial`.
  
### Success Response (200 OK)
```json
{
  "location": "Kyiv",
  "temp": 18.5,
  "condition": "Cloudy",
  "humidity": 65
}
```

---

## 2. Get Weather Forecast
Retrieves weather forecasts for the next few days.

- **URL**: `https://api.weather-service.mock/v1/forecast`
- **Method**: `GET`
- **Headers**:
  - `Authorization` (string, required): `Bearer <api_key>`
- **Query Parameters**:
  - `city` (string, required): The target city name.
  - `days` (number, optional, default: 3): Number of forecast days to fetch.

### Success Response (200 OK)
```json
{
  "location": "Kyiv",
  "forecast": [
    { "day": "Monday", "temp": 19.0, "condition": "Sunny" },
    { "day": "Tuesday", "temp": 17.5, "condition": "Rainy" }
  ]
}
```
