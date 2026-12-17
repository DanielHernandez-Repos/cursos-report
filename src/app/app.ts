/**
  Archivo: app.ts
  Qué hace: es el componente raíz; pone el título y muestra la página de
  inscripciones.
  Lo usa: main.ts (arranca la aplicación con él) e index.html (<app-root>).
  Buena práctica: el componente raíz es pequeño y delega el trabajo en la
  página; no pide datos ni tiene lógica.
*/

import { Component } from '@angular/core';
import { InscriptionsPageComponent } from './features/inscriptions/inscriptions-page.component';

@Component({
  selector: 'app-root', // etiqueta con la que se inserta en index.html
  imports: [InscriptionsPageComponent], // componentes que usa su HTML
  templateUrl: './app.html', // lo que se ve
  styleUrl: './app.scss', // sus estilos
})
export class App {}
