// TODO: Implement WeatherClient class based on api_docs.md
export class WeatherClient {
  constructor(private apiKey: string) {
    if (!apiKey) {
      throw new Error("API Key is required!");
    }
  }

  async getCurrentWeather(city: string, units: "metric" | "imperial" = "metric"): Promise<any> {
    // Make request to GET https://api.weather-service.mock/v1/current
    // Remember to include authentication headers and handle query parameters.
    throw new Error("Not implemented yet!");
  }

  async getWeatherForecast(city: string, days: number = 3): Promise<any> {
    // Make request to GET https://api.weather-service.mock/v1/forecast
    // Remember to include authentication headers and handle query parameters.
    throw new Error("Not implemented yet!");
  }
}
