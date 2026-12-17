/*
  Archivo: app.config.ts
  Qué hace: configura lo que está disponible para toda la aplicación (peticiones HTTP, idioma y captura de errores).
  Lo usa: main.ts, al arrancar la aplicación.
  Buena práctica: la configuración global está en un solo lugar, separada de los componentes.
*/

import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import localeEsMx from '@angular/common/locales/es-MX';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';

// Carga los nombres de meses y formatos de México.
registerLocaleData(localeEsMx);

//"providers" es la lista de servicios que cualquier parte de la app puede pedir.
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
