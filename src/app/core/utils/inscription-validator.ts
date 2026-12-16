import { Inscription } from '../models/inscriptions.models';

/*
    Indica si un valor es un texto con contenido.
    Recibe "unknown" porque los datos de internet pueden no respetar la interfaz.
*/

function hasText(value: unknown): boolean {
    // trim() quita espacios, así "   " cuenta como vacío.
    return typeof value === 'string' && value.trim().length > 0;
}

/*
    Aplica las reglas de la prueba a una inscripción.
    Devuelve true solo si se puede mostrar. 
    La regla de precio no aplica: el endpoint no tiene ese campo.
*/

export function isValidInscription(inscription: Inscription): boolean {
    // "?." evita que la app falle si el objeto anterior no existe.
    const course = inscription?.course;
    const sector = course?.sector;

    // Regla: nombre obligatorio.
    const hasName = hasText(course?.name);

    // Regla: categoría existente. No hay catálogo de sectores, así que
    // "existente" significa que el sector viene con identificador y nombre.
    const hasSector = Number.isFinite(sector?.id) && hasText(sector?.name);

    // Regla: datos completos. Solo se exige lo indispensable para la tarjeta.
    // Un avance de 0 es válido; la imagen es opcional.
    const hasRequiredData =
        Number.isFinite(inscription?.courseId) &&
        Number.isFinite(inscription?.advance) &&
        hasText(inscription?.inscripcionDate);

    return hasName && hasSector && hasRequiredData;
}