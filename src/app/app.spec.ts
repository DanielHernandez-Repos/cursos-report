/*
  Archivo: app.spec.ts
  Qué hace: comprueba que la aplicación muestre el título del reporte.
  Lo usa: el comando "npm test".
  Buena práctica: simula la red, así la prueba no depende de internet ni del
  servidor.
*/

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

// "describe" agrupa las pruebas de un mismo componente.
describe('App', () => {
  // "it" es una prueba. Es "async" porque usa "await" para esperar el dibujado.
  it('muestra el título del reporte', async () => {
    // TestBed arma un entorno de Angular solo para la prueba.
    TestBed.configureTestingModule({
      // El segundo provider sustituye la red real por una falsa.
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    const fixture = TestBed.createComponent(App); // crea el componente
    await fixture.whenStable(); // espera a que se pinte

    const page = fixture.nativeElement as HTMLElement; // HTML del componente
    // "?." evita un fallo si no existiera el <h1>.
    expect(page.querySelector('h1')?.textContent).toContain('Reporte de inscripciones');
  });
});
