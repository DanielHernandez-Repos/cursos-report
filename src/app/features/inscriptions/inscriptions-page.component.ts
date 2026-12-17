/**
Archivo: inscriptions-page.component.ts
Qué hace: es el contenedor de la pantalla. Pide los datos, decide qué
estado mostrar (carga, error o éxito) y reparte la información.
Lo usa: app.ts
Usa: InscriptionsService, los estados de shared/, el encabezado y el catálogo.
Buena práctica: separar el componente que obtiene datos de los que solo los
muestran, y evitar fugas de memoria con el pipe "async".
*/

import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Observable, Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { InscriptionsResponse } from '../../core/models/inscriptions.models';
import { InscriptionsService } from '../../core/services/inscriptions.service';
import { EmptyStateComponent } from '../../shared/components/empty-state.component';
import { ErrorStateComponent } from '../../shared/components/error-state.component';
import { LoadingStateComponent } from '../../shared/components/loading-state.component';
import { InscriptionCatalogComponent } from './components/inscription-catalog.component';
import { PersonHeaderComponent } from './components/person-header.component';
import { InscriptionSummaryComponent } from './components/inscription-summary.component';

/*
Situaciones posibles de la página. Al ser una sola variable, no pueden
darse a la vez estados contradictorios, como "cargando" y "con error".
*/
type PageState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: InscriptionsResponse };

//Contenedor: pide los datos, decide el estado y reparte la información.
@Component({
  selector: 'app-inscriptions-page',
  imports: [
    AsyncPipe,
    LoadingStateComponent,
    ErrorStateComponent,
    EmptyStateComponent,
    PersonHeaderComponent,
    InscriptionSummaryComponent,
    InscriptionCatalogComponent,
  ],
  templateUrl: './inscriptions-page.component.html',
})
export class InscriptionsPageComponent {
  private readonly inscriptionsService = inject(InscriptionsService);

  //Cada emisión pide que se vuelvan a cargar los datos.
  private readonly reload$ = new Subject<void>();

  /*
    Flujo de estados que consume el HTML. El pipe "async" se suscribe y
    cancela la suscripción al destruirse el componente.
    */
  protected readonly state$: Observable<PageState> = this.reload$.pipe(
    // Provoca la primera carga sin esperar a que alguien pulse un botón.
    startWith(undefined),
    // Si llega otra recarga, cancela la petición anterior.
    switchMap(() =>
      this.inscriptionsService.getInscriptions().pipe(
        map((data): PageState => ({ status: 'success', data })),
        // Se atrapa aqui para que un error no termina el flujo
        // principal y el botón "Reintentar" sigue funcionando.
        catchError((error: Error) => of<PageState>({ status: 'error', message: error.message })),
        // Primero estado de cada intento, antes de que llegue la respuesta.
        startWith<PageState>({ status: 'loading' }),
      ),
    ),
  );

  // Lo llama el boton reintentar
  protected reload(): void {
    this.reload$.next();
  }
}
