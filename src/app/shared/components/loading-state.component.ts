/**
  Archivo: loading-state.component.ts
  Qué hace: muestra un "esqueleto" de tarjetas mientras llegan los datos.
  Lo usa: inscriptions-page.component.html
  Buena práctica: avisa que la app está trabajando y respeta la preferencia
  de reducir animaciones.
*/

import { Component } from '@angular/core';

//Muestra un "esqueleto" de tarjetas mientras llegan los datos.
@Component({
  selector: 'app-loading-state',
  // role="status" hace que los lectores de pantalla anuncien el texto.
  template: `
    <div role="status">
      <p>Cargando inscripciones…</p>
      <!-- Bloques decorativos: aria-hidden los oculta a lectores de pantalla. -->
      <div class="grid" aria-hidden="true">
        <!-- @for repite el bloque; "track" identifica cada repetición. -->
        @for (item of placeholders; track item) {
          <div class="card"></div>
        }
      </div>
    </div>
  `,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: var(--grid-columns); //igual que las tarjetas
      gap: 1.5rem;
    }
    .card {
      height: 20rem;
      border-radius: var(--radius);
      background: var(--color-placeholder);
      animation: pulse 1.2s ease-in-out infinite alternate; //parpadeo suave
    }
    @keyframes pulse {
      to {
        opacity: 0.4;
      }
    }
    //Respeta a quien pide menos animaciones en su sistema.
    @media (prefers-reduced-motion: reduce) {
      .card {
        animation: none;
      }
    }
  `,
})
export class LoadingStateComponent {
  // Cuatro posiciones solo para dibujar cuatro tarjetas de relleno.
  protected readonly placeholders = [1, 2, 3, 4];
}
