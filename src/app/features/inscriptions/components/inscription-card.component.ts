/*
  Archivo: inscription-card.component.ts
  Qué hace: prepara los datos que muestra la tarjeta de un curso.
  Lo usa: inscription-catalog.component.html, una tarjeta por cada curso.
  Buena práctica: componente de presentación reutilizable: recibe datos por
  "input" y no pide nada a la API.
*/

import { DatePipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Inscription } from '../../../core/models/inscriptions.models';

//Tarjeta de un curso: solo muestra lo que recibe, no pide datos.
@Component({
  selector: 'app-inscription-card',
  imports: [DatePipe], // necesario para usar "| date" en el HTML
  templateUrl: './inscription-card.component.html',
  styleUrl: './inscription-card.component.scss',
})
export class InscriptionCardComponent {
  //La inscripción a mostrar; la entrega el componente padre.
  readonly inscription = input.required<Inscription>();

  //true en las primeras tarjetas, visibles al abrir la página.
  readonly eager = input(false); // si el padre no lo envía, vale false

  //Se activa si la imagen existe pero no logra descargarse.
  protected readonly imageFailed = signal(false);

  // Sin URL (o si falló), el HTML muestra el reemplazo.
  protected readonly imageUrl = computed(() =>
    this.imageFailed() ? undefined : this.inscription().course.imageUrl,
  );

  //Mantiene el avance entre 0 y 100 aunque llegue un dato fuera de rango.
  protected readonly advance = computed(() =>
    Math.min(100, Math.max(0, this.inscription().advance)),
  );

  // true cuando el curso llegó al 100 %.
  protected readonly completed = computed(() => this.advance() === 100);

  /*
  El endpoint envía certificationDate incluso con 0 % de avance. Para no
  sugerir que el curso está certificado, solo se muestra al completarlo.
  */
  protected readonly certificationDate = computed(() =>
    this.completed() ? this.inscription().certificationDate : null,
  );
}
