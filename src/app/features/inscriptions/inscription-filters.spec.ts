/*
  Archivo: inscription-filters.spec.ts
  Qué hace: comprueba la búsqueda y el filtro por avance.
  Lo usa: el comando "npm test".
  Buena práctica: una función auxiliar crea los datos de prueba y evita repetir código.
*/

import { Inscription } from '../../core/models/inscriptions.models';
import { filterInscriptions } from './inscription-filters';

// Crea una inscripción de prueba con el nombre y el avance indicados.
function createInscription(name: string, advance: number): Inscription {
  return {
    courseId: advance, // basta para que cada curso de prueba tenga un id distinto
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
    // Por sector: los dos son de "Tecnología".
    expect(filterInscriptions(inscriptions, 'TECNOLOGIA', 'all')).toHaveLength(2);
    // Por nombre: solo "Panadero".
    expect(filterInscriptions(inscriptions, 'pana', 'all')).toHaveLength(1);
  });

  it('filtra por avance', () => {
    const result = filterInscriptions(inscriptions, '', 'in-progress');

    // map se queda solo con los nombres para compararlos.
    expect(result.map((item) => item.course.name)).toEqual(['Florista']);
  });
});
