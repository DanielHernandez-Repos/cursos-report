import { Component, input } from '@angular/core';

// Se muestra cuando la petición funciona pero no hay nada que listar.
@Component({
  selector: 'app-empty-state',
  template: `<p role="status">{{ message() }}</p>`,
  styles: `
    p {
      text-align: center;
      padding: 3rem 1rem;
    }
  `,
})
export class EmptyStateComponent {
  /** Entrada opcional: si el padre no la envía, se usa este texto. */
  readonly message = input('No hay inscripciones para mostrar.');
}
