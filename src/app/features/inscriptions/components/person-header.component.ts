/*
  Archivo: person-header.component.ts
  Qué hace: muestra el nombre y el correo de la persona.
  Lo usa: inscriptions-page.component.html
  Buena práctica: componente pequeño de presentación, que recibe todo por
  "input". Su HTML y estilos van en el mismo archivo por ser cortos.
*/

import { Component, input } from '@angular/core';
import { Person } from '../../../core/models/inscriptions.models';

//Encabezado con los datos de la persona dueña de las inscripciones.
@Component({
  selector: 'app-person-header',
  template: `
    <header>
      <!-- "person()" lee el valor del input; luego se accede a sus campos. -->
      <h2>{{ person().name }} {{ person().lastName }}</h2>
      <p>{{ email() }}</p>
    </header>
  `,
  styles: `
    //Borde del color de acento para separar a la persona de los cursos.
    header {
      margin-bottom: 2rem;
      padding-left: 1rem;
      border-left: 4px solid var(--color-accent);
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font-size: 1.25rem; //menor que el h1: jerarquía
    }
    p {
      color: var(--color-muted);
      overflow-wrap: anywhere; //un correo largo no sale del celular
    }
  `,
})
export class PersonHeaderComponent {
  //persona dueña de las inscripciones
  readonly person = input.required<Person>();
  //El correo llega aparte porque en el JSON no está dentro de la persona.
  readonly email = input.required<string>();
}
