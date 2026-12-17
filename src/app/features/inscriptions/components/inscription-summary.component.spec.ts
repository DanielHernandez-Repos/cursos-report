/*
    Archivo: inscription-summary.component.spec.ts
    Qué hace: comprueba que el resumen cuente bien los cursos por avance.
    Lo usa: el comando "npm test".
    Buena práctica: prueba lo que se ve en pantalla, con pocos datos.
*/
import { TestBed } from '@angular/core/testing';
import { Inscription } from '../../../core/models/inscriptions.models';
import { InscriptionSummaryComponent } from './inscription-summary.component';

// Crea una inscripción de prueba con el avance indicado.
function createInscription(advance: number): Inscription {
  return {
    courseId: advance,
    inscripcionDate: '2022-01-01T00:00:00',
    certificationDate: '2022-01-01T00:00:00',
    advance,
    scoreCourse: 0,
    folioCertificate: 'folio-de-prueba',
    anyTest: true,
    course: { name: 'Curso', sector: { id: 7, name: 'Tecnología', colorTheme: '#19AAA3' } },
  };
}

describe('InscriptionSummaryComponent', () => {
  it('cuenta el total y los cursos por avance', async () => {
    const fixture = TestBed.createComponent(InscriptionSummaryComponent);
    // Dos completados, uno en progreso y ninguno sin iniciar.
    fixture.componentRef.setInput('inscriptions', [100, 100, 6].map(createInscription));
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    // Junta el número y el texto de cada recuadro.
    const stats = Array.from(page.querySelectorAll('li'), (item) => {
      const value = item.querySelector('strong')?.textContent;
      const label = item.querySelector('span')?.textContent;
      return `${value} ${label}`;
    });

    expect(stats).toEqual(['3 Cursos', '2 Completados', '1 En progreso', '0 Sin iniciar']);
  });
});