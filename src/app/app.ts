import { Component, signal } from '@angular/core';

// Es el componente Raiz, primero en mostrarse y el que contendra los demas componenetes
@Component({
  imports: [],
  // Etiqueta con la que se inserta el Index
  selector: 'app-root', 
  // Archivo que se muestra del Index
  templateUrl: './app.html',
  // Estilos del componenete
  styleUrl: './app.scss',
})

// Export: nos permite exportar archivos que se utilizaran en otro componentes
export class App {}
