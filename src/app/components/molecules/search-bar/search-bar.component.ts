import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, IonicModule, TranslateModule],
  template: `
    <ion-searchbar 
      placeholder="{{ 'SEARCH_PLACEHOLDER' | translate }}"
      animated="true"
      (ionChange)="onSearch($event)"
      [debounce]="500"
      search-icon="search-outline"
      color="light"
      class="custom-searchbar">
    </ion-searchbar>
  `,
  styles: [`
    .custom-searchbar {
      --border-radius: 20px;
      --box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      padding: 10px;
    }
  `]
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();

  onSearch(event: any) {
    const query = event.detail.value;
    if (query && query.length > 2) {
      this.search.emit(query);
    }
  }
}
