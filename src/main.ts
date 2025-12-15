import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config'; // Opcional: si separas la config
import { AppComponent } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient() // Importante si el servicio usara HTTP real
  ]
}).catch((err) => console.error(err));