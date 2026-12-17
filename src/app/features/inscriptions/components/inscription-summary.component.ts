/*
    Archivo: inscription-summary.component.ts
    Qué hace: muestra cuántos cursos hay en total y por avance.
    Lo usa: inscriptions-page.component.html
    Buena práctica: calcula los totales con "computed" y reutiliza
    filterInscriptions, así coinciden siempre con los botones de filtro.
*/
import { Component, computed, input } from '@angular/core';
import { Inscription } from '../../../core/models/inscriptions.models';
import { StatusFilter, filterInscriptions } from '../inscription-filters';

@Component({
  selector: 'app-inscription-summary',
  template: `
    <!-- <ul> porque es una lista de datos. -->
    <ul aria-label="Resumen de cursos">
      <!-- @for crea un recuadro por cada total. -->
      @for (stat of stats(); track stat.label) {
        <li>
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: grid;
      // Tantas columnas como quepan: 4 en computadora y 2 en celular.
      grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
      gap: 1rem;
      margin: 1.5rem 0;
      padding: 0;
      list-style: none; //sin viñetas
    }
    li {
      display: flex;
      flex-direction: column; //número arriba, texto abajo
      padding: 1rem 1.25rem;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    strong {
      color: var(--color-accent);
      font-size: 1.75rem;
      line-height: 1.2;
    }
    span {
      color: var(--color-muted);
      font-size: 0.875rem;
    }
  `,
})
export class InscriptionSummaryComponent {
  //Lista completa de cursos; la entrega la página
  readonly inscriptions = input.required<Inscription[]>();

  //Totales; se recalculan solo si cambia la lista.
  protected readonly stats = computed(() => {
    // Cuenta los cursos que cumplen un filtro, sin texto de búsqueda.
    const count = (status: StatusFilter) =>
      filterInscriptions(this.inscriptions(), '', status).length;

    return [
      { label: 'Cursos', value: count('all') },
      { label: 'Completados', value: count('completed') },
      { label: 'En progreso', value: count('in-progress') },
      { label: 'Sin iniciar', value: count('not-started') },
    ];
  });
}