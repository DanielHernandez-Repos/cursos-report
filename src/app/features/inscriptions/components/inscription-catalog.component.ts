/*
Archivo: inscription-catalog.component.ts
Qué hace: controla el buscador, los botones de filtro y la lista visible.
Lo usa: inscriptions-page.component.html
Usa: filterInscriptions, la tarjeta de curso y el estado de lista vacía.
Buena práctica: estado local con "signals" y valores derivados con
"computed", sin guardar datos duplicados.
*/

import { Component, computed, input, signal } from '@angular/core';
import { Inscription } from '../../../core/models/inscriptions.models';
import { EmptyStateComponent } from '../../../shared/components/empty-state.component';
import { StatusFilter, filterInscriptions } from '../inscription-filters';
import { InscriptionCardComponent } from './inscription-card.component';

//Buscador, filtros y cuadrícula de cursos.
@Component({
  selector: 'app-inscription-catalog', // nombre de la etiqueta
  imports: [EmptyStateComponent, InscriptionCardComponent], // lo que usa el HTML
  templateUrl: './inscription-catalog.component.html',
  styleUrl: './inscription-catalog.component.scss',
})
export class InscriptionCatalogComponent {
  //Todos los cursos; los entrega la página.
  readonly inscriptions = input.required<Inscription[]>();

  // Texto escrito en el buscador. Empieza vacío.
  protected readonly query = signal('');

  //Filtro elegido. Empieza mostrando todos.
  protected readonly status = signal<StatusFilter>('all');

  // Se recalcula solo cuando cambian los cursos, el texto o el filtro.
  protected readonly visible = computed(() =>
    filterInscriptions(this.inscriptions(), this.query(), this.status()),
  );

  // Botones de filtro: valor interno y texto que se ve.
  protected readonly filters: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'completed', label: 'Completados' },
    { value: 'in-progress', label: 'En progreso' },
    { value: 'not-started', label: 'Sin iniciar' },
  ];
}
