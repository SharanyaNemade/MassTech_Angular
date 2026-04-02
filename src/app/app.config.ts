import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
<<<<<<< HEAD
import { provideHttpClient, withFetch } from '@angular/common/http';
=======
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
<<<<<<< HEAD
    provideHttpClient(withFetch()),
=======
>>>>>>> 4f2996e548b3b345959910bd42e4c4202f4b1770
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
