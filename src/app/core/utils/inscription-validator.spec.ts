/**
  Archivo: inscription-validator.spec.ts
  Qué hace: comprueba las reglas de validación de una inscripción.
  Lo usa: el comando "npm test".
  Buena práctica: cada caso cambia un solo dato, así se sabe qué regla falló.
*/

import { Inscription } from '../models/inscriptions.models';
import { isValidInscription } from './inscription-validator';

// Inscripción que cumple todas las reglas; cada caso rompe solo una.
const valid: Inscription = {
  courseId: 16,
  inscripcionDate: '2020-06-04T20:06:52',
  certificationDate: '2022-11-18T13:46:31',
  advance: 0,
  scoreCourse: 0,
  folioCertificate: 'folio-de-prueba',
  anyTest: true,
  course: {
    name: 'Asistente web',
    sector: { id: 7, name: 'Tecnología', colorTheme: '#19AAA3' },
  },
};

// "describe" agrupa las pruebas de la función.
describe('isValidInscription', () => {
  // Cada "it" es un caso: describe lo que se espera.
  it('acepta un curso completo, aunque tenga 0 de avance y no tenga imagen', () => {
    expect(isValidInscription(valid)).toBe(true);
  });

  it('rechaza un nombre vacío o con solo espacios', () => {
    // "..." copia el objeto para cambiar un único dato.
    const course = { ...valid.course, name: '   ' };

    expect(isValidInscription({ ...valid, course })).toBe(false);
  });

  it('rechaza un sector sin nombre', () => {
    // El sector está dentro del curso, por eso se copian los dos niveles.
    const sector = { ...valid.course.sector, name: '' };
    const course = { ...valid.course, sector };

    expect(isValidInscription({ ...valid, course })).toBe(false);
  });

  it('rechaza una inscripción sin fecha', () => {
    expect(isValidInscription({ ...valid, inscripcionDate: '' })).toBe(false);
  });
});
