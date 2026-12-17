/*
  Archivo: inscription-filters.ts
  Qué hace: contiene la lógica del buscador y de los filtros por avance.
  Lo usan: inscription-catalog.component.ts y su prueba.
  Buena práctica: la lógica está separada de la pantalla en funciones puras,
  así se puede probar sin dibujar ningún componente.
*/

import { Inscription } from '../../core/models/inscriptions.models';

//Opciones del filtro por avance.
export type StatusFilter = 'all' | 'completed' | 'in-progress' | 'not-started';

//Indica si el avance de un curso corresponde al filtro elegido.
function matchesStatus(advance: number, status: StatusFilter): boolean {
  // Cada caso define que avance pertenece a cada filtro.
  switch (status) {
    case 'completed':
      return advance >= 100;
    case 'in-progress':
      return advance > 0 && advance < 100;
    case 'not-started':
      return advance <= 0;
    case 'all':
      return true;
  }
}

//Quita mayúsculas y acentos para que "tecnologia" encuentre "Tecnología".
function normalize(text: string): string {
  return text
    .normalize('NFD') //separa cada letra de su acento
    .replace(/\p{Diacritic}/gu, '') //elimina los acentos
    .toLowerCase() //todo el minusculas
    .trim(); //quita espacios al inicio y final
}

//Devuelve los cursos que cumplen la búsqueda y el filtro a la vez.
export function filterInscriptions(
  inscriptions: Inscription[],
  query: string,
  status: StatusFilter,
): Inscription[] {
  const search = normalize(query);

  // filter devuelve una lista nueva la original no se modifica.
  return inscriptions.filter(({ advance, course }) => {
    // se busca a la vez en el nombre del curso y en el sector
    const text = normalize(`${course.name} ${course.sector.name}`);
    return text.includes(search) && matchesStatus(advance, status);
  });
}
