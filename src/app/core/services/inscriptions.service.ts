import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { INSCRIPTIONS_URL } from '../config/api.config';
import { InscriptionsResponse } from '../models/inscriptions.models';
import { isValidInscription } from '../utils/inscription-validator';

/*
    Único punto de la app que habla con el endpoint.
    "providedIn: 'root'" crea una sola instancia compartida por toda la app.
*/

@Injectable({ providedIn: 'root' })
export class InscriptionsService {
    // inject() pide a Angular la herramienta para hacer peticiones.
    private readonly http = inject(HttpClient);

    /**
      Devuelve un Observable: datos que llegarán después. 
      La petición no se hace hasta que alguien se suscribe.
    */
    getInscriptions(): Observable<InscriptionsResponse> {
        return this.http.get<InscriptionsResponse>(INSCRIPTIONS_URL).pipe(
            // map transforma la respuesta antes de entregarla.
            map((response) => ({
                ...response, // copia email y people sin cambios
                inscriptions: response.inscriptions.filter(isValidInscription),
            })),
            // Va al final para atrapar fallos de la petición y también del map.
            catchError((error: unknown) =>
                throwError(() => new Error(this.getErrorMessage(error))),
            ),
        );
    }

    //Traduce el error técnico a un mensaje que entienda la persona usuaria.
    private getErrorMessage(error: unknown): string {
        //si los datos llegaron pero no tiene formato json marca error
        if (!(error instanceof HttpErrorResponse) || error.status === 200) {
            return 'La información recibida no tiene el formato esperado.';
        }
        // status 0: no hubo respuesta (sin internet o bloqueo CORS).
        if (error.status === 0) {
            return 'No fue posible conectar con el servidor. Revisa tu conexión.';
        }
        return `El servidor respondió con un error (${error.status}). Intenta más tarde.`;
    }
}