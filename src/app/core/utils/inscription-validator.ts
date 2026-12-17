/**
  Archivo: inscription-validator.ts
  Qué hace: aplica las reglas de la prueba para decidir si un curso se muestra.
  Lo usan: inscriptions.service.ts y su prueba.
  Buena práctica: funciones puras (no modifican nada y, con la misma entrada,
  dan el mismo resultado), por eso son fáciles de probar.
 
  La regla "precio mayor a 0" no aplica: el endpoint no tiene ese campo.
*/

import { Inscription } from '../models/inscriptions.models';

/*
  Indica si un valor es un texto con contenido.
  Recibe "unknown" porque los datos de internet pueden no respetar la interfaz.
*/

function hasText(value: unknown): boolean {
  // trim() quita espacios, así "   " cuenta como vacío.
  return typeof value === 'string' && value.trim().length > 0;
}

//Devuelve true solo si la inscripcion cumple con todas las reglas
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
