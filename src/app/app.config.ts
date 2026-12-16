import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeEsMx from '@angular/common/locales/es-MX';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';

// Carga los nombres de meses y formatos de México.
registerLocaleData(localeEsMx);

/*
 Configuración que se aplica a toda la aplicación.
 "providers" es la lista de servicios que cualquier parte de la app puede pedir.
*/
export const appConfig: ApplicationConfig = {
  providers: [
    // Envía a Angular los errores no capturados del navegador.
    provideBrowserGlobalErrorListeners(),
    // Habilita HttpClient, la herramienta para pedir datos a una API.
    provideHttpClient(),
    // Hace que fechas y números se muestren en español de México.
    { provide: LOCALE_ID, useValue: 'es-MX' },
  ],
};
