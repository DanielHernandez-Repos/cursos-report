import { Inscription } from '../../core/models/inscriptions.models';
import { filterInscriptions } from './inscription-filters';

//Crea una inscripción de prueba con el nombre y avance indicados.
function createInscription(name: string, advance: number): Inscription {
  return {
    courseId: advance,
    inscripcionDate: '2022-01-01T00:00:00',
    certificationDate: '2022-01-01T00:00:00',
    advance,
    scoreCourse: 0,
    folioCertificate: 'folio-de-prueba',
    anyTest: true,
    course: { name, sector: { id: 7, name: 'Tecnología', colorTheme: '#19AAA3' } },
  };
}

describe('filterInscriptions', () => {
  // Dos cursos: uno completado y otro a medias.
  const inscriptions = [createInscription('Panadero', 100), createInscription('Florista', 6)];

  it('busca por nombre o sector sin distinguir acentos ni mayúsculas', () => {
    expect(filterInscriptions(inscriptions, 'TECNOLOGIA', 'all')).toHaveLength(2);
    expect(filterInscriptions(inscriptions, 'pana', 'all')).toHaveLength(1);
  });

  it('filtra por avance', () => {
    const result = filterInscriptions(inscriptions, '', 'in-progress');

    // map se queda solo con los nombres para compararlos.
    expect(result.map((item) => item.course.name)).toEqual(['Florista']);
  });
});
