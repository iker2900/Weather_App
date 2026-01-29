import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

// Atoms
import { WeatherIconComponent } from './atoms/weather-icon/weather-icon.component';

// Molecules
import { SearchBarComponent } from './molecules/search-bar/search-bar.component';

// Organisms
import { CurrentWeatherComponent } from './organisms/current-weather/current-weather.component';
import { ForecastComponent } from './organisms/forecast/forecast.component';


@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    TranslateModule,
    WeatherIconComponent,
    SearchBarComponent,
    CurrentWeatherComponent,
    ForecastComponent
  ],
  exports: [
    TranslateModule,
    WeatherIconComponent,
    SearchBarComponent,
    CurrentWeatherComponent,
    ForecastComponent
  ]
})
export class SharedModule { }
