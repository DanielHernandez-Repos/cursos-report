
/* 
Formaremos la respuesta del endpoint TestReport
los nombre deben ser identicos al JSON
 */

//Persona dueña de las inscripciones
export interface Person {
    name: string;
    lastName: string;
}

//Categoría a la que pertenece un curso.
export interface Sector {
    id: number; // number = cualquier número, entero o decimal
    name: string;
    colorTheme: string; // color en hexadecimal, p. ej. "#19AAA3"
}

//Datos del curso, independientes de quién lo cursa.
export interface Course {
    name: string;
    imageUrl?: string; // "?" = opcional: algunos cursos no traen imagen
    sector: Sector; // una interfaz puede usar otra como tipo en este caso Sector
}

//Relación entre la persona y un curso: su progreso en él.
export interface Inscription {
    courseId: number; // identificador del curso
    reactionId?: number; // solo aparece en algunas inscripciones
    inscripcionDate: string; // fecha como texto ISO; JSON no tiene tipo fecha
    certificationDate: string;
    advance: number; // avance del curso
    scoreCourse: number; // calificación
    folioCertificate: string; // identificador único del certificado
    anyTest: boolean; // boolean = true o false
    course: Course; //Una interfaz Course
}

//Exportamos las interfaces
export interface InscriptionsResponse {
  email: string;
  people: Person[]; // "[]" = lista de personas
  inscriptions: Inscription[];
}