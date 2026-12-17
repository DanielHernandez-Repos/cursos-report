/**
    Archivo: api.config.ts
    Qué hace: guarda la ruta del endpoint de inscripciones.
    Lo usan: inscriptions.service.ts y su prueba.
    Buena práctica: la URL está en un solo lugar; si cambia, se edita una línea.
    La ruta es relativa porque el servidor no permite CORS: en desarrollo,
    proxy.conf.json la reenvía a besvc.capacitateparaelempleo.org.
    Incluye "/old/", que difiere de la URL escrita en el documento de la prueba.
*/
export const INSCRIPTIONS_URL = '/old/api/inscriptions/TestReport';
