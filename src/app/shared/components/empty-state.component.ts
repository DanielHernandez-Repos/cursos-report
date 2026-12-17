/*
  Archivo: empty-state.component.ts
  Qué hace: muestra un mensaje cuando no hay nada que listar.
  Lo usa: inscriptions-page.component.html (no hay inscripciones) e
  inscription-catalog.component.html (la búsqueda no encontró cursos).
  Buena práctica: un solo componente para dos situaciones; tiene un texto por
  defecto y el padre puede cambiarlo con "input".
*/

import { Component, input } from '@angular/core';

// Se muestra cuando la petición funciona pero no hay nada que listar.
@Component({
  selector: 'app-empty-state',
  // role="status" permite que los lectores de pantalla anuncien el mensaje.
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
