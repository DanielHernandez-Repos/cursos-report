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
    header { margin-bottom: 1.5rem; }
    h2, p { margin: 0; }
    p { overflow-wrap: anywhere; } //un correo largo no rompe el diseño
  `,
})
export class PersonHeaderComponent {
    readonly person = input.required<Person>();
    //El correo llega aparte porque en el JSON no está dentro de la persona.
    readonly email = input.required<string>();
}