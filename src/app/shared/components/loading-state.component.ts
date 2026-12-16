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
      /* Tantas columnas como quepan, de al menos 14rem cada una. */
      grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
      gap: 1rem;
    }
    .card {
      height: 12rem;
      border-radius: 0.5rem;
      background: #e5e7eb;
      animation: pulse 1.2s ease-in-out infinite alternate;
    }
    @keyframes pulse {
      to { opacity: 0.4; }
    }
    /* Respeta a quien pide menos animaciones en su sistema. */
    @media (prefers-reduced-motion: reduce) {
      .card { animation: none; }
    }
  `,
})
export class LoadingStateComponent {
    // Cuatro posiciones solo para dibujar cuatro tarjetas de relleno.
    protected readonly placeholders = [1, 2, 3, 4];
}