import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { ForecastList } from 'src/app/models/weather.interface';
import { WeatherIconComponent } from '../../atoms/weather-icon/weather-icon.component';

@Component({
  selector: 'app-forecast',
  standalone: true,
  imports: [CommonModule, IonicModule, TranslateModule, WeatherIconComponent],
  template: `
    <div class="forecast-container" *ngIf="hourly && hourly.length > 0">
      
      <!-- Hourly Section -->
      <h3 class="section-title">{{ 'TODAY' | translate }}</h3>
      <div class="hourly-scroll">
        <div class="hourly-item" *ngFor="let item of hourly">
          <span class="time">{{ item.dt * 1000 | date:'HH:mm' }}</span>
          <app-weather-icon [code]="item.weather[0].icon"></app-weather-icon>
          <span class="temp">{{ item.main.temp | number:'1.0-0' }}°</span>
        </div>
      </div>

      <!-- Daily Section -->
      <h3 class="section-title">{{ 'NEXT_DAYS' | translate }}</h3>
      <div class="daily-list">
        <div class="daily-item" *ngFor="let item of daily">
          <span class="day-name">{{ item.dt * 1000 | date:'EEEE' }}</span>
          <div class="day-condition">
            <app-weather-icon [code]="item.weather[0].icon"></app-weather-icon>
            <span>{{ item.weather[0].description }}</span>
          </div>
          <div class="day-temp">
            <span class="max">{{ item.main.temp_max | number:'1.0-0' }}°</span>
            <span class="min">{{ item.main.temp_min | number:'1.0-0' }}°</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .forecast-container {
      padding: 0 20px;
      color: white;
    }
    .section-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin: 20px 0 10px;
      opacity: 0.9;
    }

    /* Hourly Scroll */
    .hourly-scroll {
      display: flex;
      overflow-x: auto;
      gap: 15px;
      padding-bottom: 10px;
      scrollbar-width: none; /* Firefox */
    }
    .hourly-scroll::-webkit-scrollbar { display: none; }
    
    .hourly-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: rgba(255,255,255,0.1);
      padding: 10px;
      border-radius: 20px;
      min-width: 70px;
    }
    .time { font-size: 0.9rem; opacity: 0.8; margin-bottom: 5px; }
    .temp { font-size: 1.1rem; font-weight: 600; margin-top: 5px; }

    /* Daily List */
    .daily-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-bottom: 40px;
    }
    .daily-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: rgba(255,255,255,0.1);
      padding: 15px;
      border-radius: 15px;
    }
    .day-name { font-weight: 600; width: 30%; }
    .day-condition { 
        display: flex; 
        align-items: center; 
        width: 40%;
        color: #ddd;
        font-size: 0.9rem;
    }
    .day-condition app-weather-icon { width: 30px; height: 30px; margin-right: 5px; }
    .day-temp { text-align: right; width: 30%; }
    .max { font-weight: 600; margin-right: 10px; }
    .min { opacity: 0.7; }
  `]
})
export class ForecastComponent implements OnInit {
  @Input() forecastList: ForecastList[] = [];
  
  hourly: ForecastList[] = [];
  daily: ForecastList[] = [];

  constructor() { }

  ngOnInit() {}

  ngOnChanges() {
    if (this.forecastList && this.forecastList.length > 0) {
      this.processForecast();
    }
  }

  processForecast() {
    // 5 Day / 3 Hour forecast
    // Hourly view: take the first 8 items (next 24 hours approx) or stick to "today" logic
    this.hourly = this.forecastList.slice(0, 8); 

    // Daily view: approximate daily by taking one item every 8 (24h/3h = 8 items per day)
    // Ideally we would aggregate or find the max/min per day, but for a simple "list" visualization:
    this.daily = [];
    const seenDays = new Set();
    
    for(const item of this.forecastList) {
       const date = new Date(item.dt * 1000).toDateString();
       if(!seenDays.has(date)) {
         this.daily.push(item);
         seenDays.add(date);
       }
    }
    // Remove "today" from daily if we only want "next days"
    // But usually people want to see today's overview too.
    // Let's cap at 5 days.
    this.daily = this.daily.slice(1, 6); // visual preference
  }
}
