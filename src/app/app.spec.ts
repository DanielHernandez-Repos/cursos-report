import { TestBed } from '@angular/core/testing';
import { App } from './app';

// decribe: agrupa las pruebas de un mismo componenete
describe('App', () => {

  // it: es un caso de prueba describe lo que esperamos que se utilice
  it('muestra el título del reporte', async () => {
    // Crea el componenete en un entorno de prueba
    const fixture = TestBed.createComponent(App);
    //Espera a que Angular termine de printar la pantalla
    await fixture.whenStable();
    
    // Toma el HTML generado y comprueba que el titulo contenga el texto generado
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Reporte de inscripciones');
  });
});