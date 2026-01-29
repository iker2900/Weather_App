import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SharedModule } from '../components/shared.module';
import { WeatherService } from '../services/weather.service';
import { ForecastList, WeatherResponse } from '../models/weather.interface';
import { LoadingController, ToastController } from '@ionic/angular';
import { forkJoin, Observable, Subscription } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, TranslateModule, SharedModule]
})
export class HomePage {

  currentWeather: WeatherResponse | null = null;
  forecastList: ForecastList[] = [];
  
  loading: boolean = false;
  bgImage: string = 'assets/bg-default.jpg'; // We can make this dynamic later
  
  private searchSub: Subscription | null = null;

  constructor(
    private weatherService: WeatherService,
    private translate: TranslateService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {
    this.translate.setDefaultLang('es');
    this.translate.use('es');
  }

  ngOnInit() {
    this.loadDefaultLocation();
  }

  async loadDefaultLocation() {
    // Attempt to load current location on startup
    this.getCurrentLocation();
  }

  async onSearch(city: string) {
    if (!city) return;
    
    // Cancel previous search if active
    if (this.searchSub) {
      this.searchSub.unsubscribe();
    }

    const loading = await this.loadingCtrl.create({ message: 'Buscando...' });
    await loading.present();

    this.searchSub = this.weatherService.getCityCoordinates(city).subscribe({
      next: (locations) => {
        if (locations && locations.length > 0) {
          const { lat, lon } = locations[0];
          this.fetchWeatherData(lat, lon)
            .pipe(finalize(() => loading.dismiss()))
            .subscribe({
              error: (err) => {
                console.error(err);
                this.showToast('Error al obtener datos del tiempo');
              }
            });
        } else {
          loading.dismiss();
          this.showToast('Ciudad no encontrada');
        }
      },
      error: (err) => {
        console.error(err);
        loading.dismiss();
        this.showToast('Error al buscar ciudad');
      }
    });
  }

  async getCurrentLocation() {
    const loading = await this.loadingCtrl.create({ message: 'Obteniendo ubicación...' });
    await loading.present();

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
         navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      if (position) {
         this.fetchWeatherData(position.coords.latitude, position.coords.longitude)
           .pipe(finalize(() => loading.dismiss()))
           .subscribe({
             error: (err) => {
                console.error(err);
                this.showToast('Error al obtener datos del tiempo');
             }
           });
      } else {
        loading.dismiss();
      }
    } catch (e) {
      console.error(e);
      loading.dismiss();
      this.showToast('No se pudo obtener la ubicación. Activela en su navegador.');
    }
  }

  fetchWeatherData(lat: number, lon: number): Observable<any> {
    return forkJoin({
      current: this.weatherService.getCurrentWeather(lat, lon),
      forecast: this.weatherService.getForecast(lat, lon)
    }).pipe(
      tap({
        next: (res: any) => {
          this.currentWeather = res.current;
          this.forecastList = res.forecast.list;
          this.updateBackground(res.current.weather[0].main);
        }
      })
    );
  }

  async showToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      position: 'bottom',
      color: 'danger'
    });
    toast.present();
  }

  toggleLanguage() {
    // Extra: toggle support
    const current = this.translate.currentLang;
    this.translate.use(current === 'es' ? 'en' : 'es');
  }

  updateBackground(condition: string) {
    // Simple dynamic logic
    // In a real app, map conditions to asset URLs
    // For now we will use CSS gradients in SCSS based on a class or style binding
    // But since we are using glassmorphism, a nice gradient background on the content is key.
  }
}
