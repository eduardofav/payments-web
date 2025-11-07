import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app/app.routes';
import { provideZonelessChangeDetection } from '@angular/core';


bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideZonelessChangeDetection(),
    provideHttpClient(
      withFetch()
    )
  ]
});