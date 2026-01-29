import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

console.log('Bootstrapping AppModule...');
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error('Bootstrap Error:', err));
