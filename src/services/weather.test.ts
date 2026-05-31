import test from "node:test";
import assert from "node:assert";
import { WeatherClient } from "./weather.js";

test("WeatherClient getCurrentWeather calls fetch with correct options and returns data", async (t) => {
  const client = new WeatherClient("test-key-123");
  
  // Mock global fetch
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    assert.strictEqual(url, "https://api.weather-service.mock/v1/current?city=Kyiv&units=metric");
    assert.strictEqual(init?.headers?.["Authorization"], "Bearer test-key-123");
    
    return {
      ok: true,
      json: async () => ({
        location: "Kyiv",
        temp: 18.5,
        condition: "Cloudy",
        humidity: 65
      })
    } as any;
  });

  const weather = await client.getCurrentWeather("Kyiv", "metric");
  assert.strictEqual(weather.location, "Kyiv");
  assert.strictEqual(weather.temp, 18.5);
  assert.strictEqual(weather.condition, "Cloudy");
});

test("WeatherClient getWeatherForecast fetches forecast correctly", async (t) => {
  const client = new WeatherClient("test-key-123");
  
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    assert.strictEqual(url, "https://api.weather-service.mock/v1/forecast?city=Kyiv&days=3");
    assert.strictEqual(init?.headers?.["Authorization"], "Bearer test-key-123");
    
    return {
      ok: true,
      json: async () => ({
        location: "Kyiv",
        forecast: [
          { day: "Monday", temp: 19.0, condition: "Sunny" }
        ]
      })
    } as any;
  });

  const forecast = await client.getWeatherForecast("Kyiv", 3);
  assert.strictEqual(forecast.location, "Kyiv");
  assert.strictEqual(forecast.forecast[0].day, "Monday");
});
