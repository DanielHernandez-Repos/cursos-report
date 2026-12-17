/*
  Archivo: main.ts
  Qué hace: es el punto de entrada; arranca la aplicación Angular.
  Lo usa: el proceso de compilación (angular.json lo indica en "browser").
  Buena práctica: solo arranca la app; la configuración vive en app.config.ts y la interfaz en app.ts.
*/

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Arranca con App como componente raíz y aplica appConfig.
// Si el arranque falla, el error se muestra en la consola del navegador.
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
