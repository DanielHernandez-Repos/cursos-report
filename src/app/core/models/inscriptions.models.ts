/*
  Archivo: inscriptions.models.ts
  Qué hace: define con interfaces la forma de los datos que devuelve el endpoint.
  Lo usan: el servicio, el validador, los filtros y los componentes.
  Buena práctica: tipado sin "any", para detectar errores al compilar.
  Los nombres de los campos son idénticos a los del JSON, aunque mezclen idiomas.
  Las interfaces no validan datos reales: de eso se encarga inscription-validator.ts.
*/

//Persona dueña de las inscripciones
export interface Person {
  name: string;
  lastName: string;
}

//Categoría a la que pertenece un curso.
export interface Sector {
  id: number;
  name: string;
  colorTheme: string; // color en hexadecimal, p. ej. "#19AAA3"
}

//Datos del curso, independientes de quién lo cursa.
export interface Course {
  name: string;
  imageUrl?: string; // "?" = opcional: algunos cursos no traen imagen
  sector: Sector;
}

//Relación entre la persona y un curso: su progreso en él.
export interface Inscription {
  courseId: number;
  reactionId?: number; // opcional: solo aparece en algunas inscripciones
  inscripcionDate: string; // fecha como texto ISO; JSON no tiene tipo fecha
  certificationDate: string; // llega incluso en cursos sin avance
  advance: number; // porcentaje de avanze de 0 a 100
  scoreCourse: number; // calificación
  folioCertificate: string; // folio del certificado
  anyTest: boolean; // se recibe del endpoint la app no lo usa
  course: Course;
}

//Exportamos las interfaces
export interface InscriptionsResponse {
  email: string;
  people: Person[]; // lista, aun que ahora solo trae una sola persona
  inscriptions: Inscription[];
}
