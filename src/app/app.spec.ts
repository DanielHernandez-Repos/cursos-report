import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

// "describe" agrupa las pruebas de un mismo componente.
describe('App', () => {
  it('muestra el título del reporte', async () => {
    // La página pide datos al crearse; se simula la red para no usar internet.
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(App); // crea el componente
    await fixture.whenStable(); // espera a que se pinte

    const page = fixture.nativeElement as HTMLElement; // su HTML
    // "?." evita un fallo si no existiera el <h1>.
    expect(page.querySelector('h1')?.textContent).toContain('Reporte de inscripciones');
  });
});
