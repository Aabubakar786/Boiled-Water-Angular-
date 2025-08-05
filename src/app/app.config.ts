import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideQueryClient, QueryClient } from '@tanstack/angular-query-experimental';
import { provideIcons } from '@ng-icons/core';
import { heroUsers } from '@ng-icons/heroicons/outline';
import { featherAirplay } from '@ng-icons/feather-icons';
import { TranslocoHttpLoader } from './transloco-loader';
import { provideTransloco } from '@ngneat/transloco';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';
import { ErrorHandler } from '@angular/core';
import { GlobalErrorHandler } from './global-error-handler';
const queryClient = new QueryClient();

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay()),
    provideStore(),
    provideEffects(),
    provideQueryClient(queryClient),
    provideIcons({ heroUsers, featherAirplay }), provideHttpClient(withInterceptors([authInterceptor])), provideTransloco({
        config: { 
          availableLangs: ['(en', 'es', 'ar', 'ur)'],
          defaultLang: '(en',
          // Remove this option if your application doesn't support changing language in runtime.
          reRenderOnLangChange: true,
          prodMode: !isDevMode(),
        },
        loader: TranslocoHttpLoader
      }),
      { provide: ErrorHandler, useClass: GlobalErrorHandler }
]
};
