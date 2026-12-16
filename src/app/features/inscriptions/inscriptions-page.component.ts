import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Observable, Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { InscriptionsResponse } from '../../core/models/inscriptions.models';
import { InscriptionsService } from '../../core/services/inscriptions.service';
import { EmptyStateComponent } from '../../shared/components/empty-state.component';
import { ErrorStateComponent } from '../../shared/components/error-state.component';
import { LoadingStateComponent } from '../../shared/components/loading-state.component';
// import { InscriptionCardComponent } from './components/inscription-card.component';
import { InscriptionCatalogComponent } from './components/inscription-catalog.component';
import { PersonHeaderComponent } from './components/person-header.component';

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
        InscriptionCatalogComponent,
    ],
    templateUrl: './inscriptions-page.component.html'
})
export class InscriptionsPageComponent {
    private readonly inscriptionsService = inject(InscriptionsService);

    //Cada emisión pide que se vuelvan a cargar los datos.
    private readonly reload$ = new Subject<void>();

    /*
      Flujo de estados que consume el HTML. El pipe "async" se suscribe y
      cancela la suscripción al destruirse el componente: no hay fugas.
    */
    protected readonly state$: Observable<PageState> = this.reload$.pipe(
        // Provoca la primera carga sin esperar a que alguien pulse un botón.
        startWith(undefined),
        // Si llega otra recarga, cancela la petición anterior.
        switchMap(() =>
            this.inscriptionsService.getInscriptions().pipe(
                map((data): PageState => ({ status: 'success', data })),
                // Dentro del switchMap: así un error no termina el flujo principal
                // y el botón "Reintentar" sigue funcionando.
                catchError((error: Error) =>
                    of<PageState>({ status: 'error', message: error.message }),
                ),
                // Lo primero que se emite en cada intento, antes de la respuesta.
                startWith<PageState>({ status: 'loading' }),
            ),
        ),
    );

    protected reload(): void {
        this.reload$.next();
    }
}