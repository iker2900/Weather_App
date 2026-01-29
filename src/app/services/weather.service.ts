import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { WeatherResponse, ForecastResponse, GeoResponse } from '../models/weather.interface';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = environment.openWeatherApiKey;
  private url = environment.openWeatherUrl;
  private geoUrl = 'https://api.openweathermap.org/geo/1.0/direct';

  constructor(private http: HttpClient) { }

  /**
   * Get current weather for a location (lat, lon)
   */
  getCurrentWeather(lat: number, lon: number): Observable<WeatherResponse> {
    return this.http.get<WeatherResponse>(`${this.url}/weather`, {
      params: {
        lat: lat.toString(),
        lon: lon.toString(),
        appid: this.apiKey,
        units: 'metric', // Use metric by default
        lang: 'es' // Default language spanish, can be dynamic
      }
    });
  }

  /**
   * Get 5 day / 3 hour forecast for a location (lat, lon)
   */
  getForecast(lat: number, lon: number): Observable<ForecastResponse> {
    return this.http.get<ForecastResponse>(`${this.url}/forecast`, {
      params: {
        lat: lat.toString(),
        lon: lon.toString(),
        appid: this.apiKey,
        units: 'metric',
        lang: 'es'
      }
    });
  }

  /**
   * Geocoding: City Name -> Lat/Lon
   */
  getCityCoordinates(cityName: string): Observable<GeoResponse[]> {
    return this.http.get<GeoResponse[]>(this.geoUrl, {
      params: {
        q: cityName,
        limit: '5',
        appid: this.apiKey
      }
    });
  }
}
