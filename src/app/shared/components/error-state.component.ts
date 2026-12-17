/*
  Archivo: error-state.component.ts
  Qué hace: muestra un mensaje de error y un botón para reintentar.
  Lo usa: inscriptions-page.component.html
  Buena práctica: componente reutilizable que no sabe cómo pedir datos: recibe
  el mensaje con "input" y avisa al padre con "output".
*/

import { Component, input, output } from '@angular/core';

/*
Muestra un mensaje de error y un botón para reintentar.
No sabe cómo pedir datos: solo avisa a su componente padre.
*/
@Component({
  selector: 'app-error-state',
  template: `
    <!-- role="alert" anuncia el error de inmediato. -->
    <div class="box" role="alert">
      <!-- message() con paréntesis porque es un signal: así se lee su valor. -->
      <p>{{ message() }}</p>
      <!-- (click) escucha el clic; emit() envía el aviso al padre. -->
      <button type="button" (click)="retry.emit()">Reintentar</button>
    </div>
  `,
  styles: `
    .box {
      text-align: center;
      padding: 3rem 1rem;
    }
    button {
      padding: 0.625rem 1.5rem;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-accent);
      color: var(--color-surface);
      font: inherit; /* los botones no heredan la fuente por defecto */
      cursor: pointer; /* muestra la mano al pasar el mouse */
    }
  `,
})
export class ErrorStateComponent {
  //Entrada: el padre decide qué texto mostrar. "required" lo hace obligatorio.
  readonly message = input.required<string>();

  //Salida: evento que el padre escucha. <void> significa que no envía datos.
  readonly retry = output<void>();
}
