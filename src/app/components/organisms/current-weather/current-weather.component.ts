import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { WeatherResponse } from 'src/app/models/weather.interface';
import { WeatherIconComponent } from '../../../atoms/weather-icon/weather-icon.component';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule, IonicModule, TranslateModule, WeatherIconComponent],
  template: `
    <ion-card class="weather-card" *ngIf="data">
      <ion-card-content>
        <div class="header">
          <h2>{{ data.name }}, {{ data.sys.country }}</h2>
          <p>{{ data.dt * 1000 | date:'EEEE, d MMMM' }}</p>
        </div>

        <div class="main-info">
          <div class="temp-container">
            <app-weather-icon [code]="data.weather[0].icon"></app-weather-icon>
            <span class="temperature">{{ data.main.temp | number:'1.0-0' }}°</span>
          </div>
          <div class="condition">{{ data.weather[0].description | titlecase }}</div>
        </div>

        <div class="details-grid">
          <div class="detail-item">
            <ion-icon name="water-outline"></ion-icon>
            <span>{{ 'HUMIDITY' | translate }}</span>
            <strong>{{ data.main.humidity }}%</strong>
          </div>
          <div class="detail-item">
            <ion-icon name="speedometer-outline"></ion-icon>
            <span>{{ 'WIND' | translate }}</span>
            <strong>{{ data.wind.speed }} km/h</strong>
          </div>
          <div class="detail-item">
            <ion-icon name="eye-outline"></ion-icon>
            <span>{{ 'VISIBILITY' | translate }}</span>
            <strong>{{ data.visibility / 1000 }} km</strong>
          </div>
          <div class="detail-item">
             <!-- Placeholder for UV since standard API doesn't give it without OneCall. 
                  If user had OneCall we would use it. display hidden if not present -->
            <ion-icon name="sunny-outline"></ion-icon>
            <span>{{ 'PRESSURE' | translate }}</span>
            <strong>{{ data.main.pressure }} hPa</strong>
          </div>
        </div>
      </ion-card-content>
    </ion-card>
  `,
  styles: [`
    .weather-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-radius: 20px;
      margin: 20px;
      box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: white;
    }
    .header { text-align: center; margin-bottom: 20px; }
    .header h2 { font-size: 2rem; font-weight: 600; margin: 0; }
    .header p { font-size: 1rem; opacity: 0.8; margin: 5px 0 0; }
    
    .main-info { 
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      margin-bottom: 30px; 
    }
    .temp-container { display: flex; align-items: center; justify-content: center; }
    .temperature { font-size: 4rem; font-weight: 700; margin-left: 10px; }
    .condition { font-size: 1.2rem; font-weight: 500; opacity: 0.9; }

    .details-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }
    .detail-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: rgba(255,255,255,0.05);
      padding: 10px;
      border-radius: 15px;
    }
    .detail-item ion-icon { font-size: 1.5rem; margin-bottom: 5px; }
    .detail-item span { font-size: 0.8rem; opacity: 0.7; }
    .detail-item strong { font-size: 1rem; font-weight: 600; }
  `]
})
export class CurrentWeatherComponent implements OnInit {
  @Input() data: WeatherResponse | null = null;
  constructor() { }
  ngOnInit() {}
}
