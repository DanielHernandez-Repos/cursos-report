import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';



export const appConfig: ApplicationConfig = {
  // Providers: es la lista de servicios que cualquier parte de la app puede pedir
  providers: [
    // Este servicio envia a Angular los errores no capturados del navegador, para que no ser pierdan
    provideBrowserGlobalErrorListeners(),

    // Ester servicio nos ayuda a consumir datos de una API
    provideHttpClient()
    
  ]
};
