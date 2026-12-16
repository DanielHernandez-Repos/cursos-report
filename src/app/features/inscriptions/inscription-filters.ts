import { Inscription } from '../../core/models/inscriptions.models';

//Opciones del filtro por avance.
export type StatusFilter = 'all' | 'completed' | 'in-progress' | 'not-started';

//Indica si el avance de un curso corresponde al filtro elegido.
function matchesStatus(advance: number, status: StatusFilter): boolean {
  // switch ejecuta el caso que coincida con el filtro.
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
  // NFD separa la letra de su acento y la expresión elimina el acento.
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

//Devuelve los cursos que cumplen la búsqueda y el filtro a la vez.
export function filterInscriptions(
  inscriptions: Inscription[],
  query: string,
  status: StatusFilter,
): Inscription[] {
  const search = normalize(query);

  // filter conserva solo los elementos para los que se devuelve true.
  return inscriptions.filter(({ advance, course }) => {
    const text = normalize(`${course.name} ${course.sector.name}`);
    return text.includes(search) && matchesStatus(advance, status);
  });
}
