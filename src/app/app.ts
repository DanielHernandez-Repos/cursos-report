import { Component } from '@angular/core';
import { InscriptionsPageComponent } from './features/inscriptions/inscriptions-page.component';

//Componente raíz: pone el título y muestra la página de inscripciones. */
@Component({
  selector: 'app-root', // etiqueta con la que se inserta en index.html
  imports: [InscriptionsPageComponent], // componentes que usa su HTML
  templateUrl: './app.html', // lo que se ve
  styleUrl: './app.scss', // sus estilos
})
export class App {}
