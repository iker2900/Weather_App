import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="icon-container">
      <img [src]="iconUrl" *ngIf="code" alt="Weather Icon">
    </div>
  `,
  styles: [`
    .icon-container {
      display: inline-block;
      width: 100px;
      height: 100px;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.5));
    }
  `]
})
export class WeatherIconComponent {
  @Input() code: string = '';

  get iconUrl(): string {
    return `https://openweathermap.org/img/wn/${this.code}@4x.png`;
  }
}
