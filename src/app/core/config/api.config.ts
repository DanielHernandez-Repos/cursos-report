/*
    Ruta del endpoint. Es relativa porque el servidor no permite CORS:
    en desarrollo, proxy.conf.json la reenvía a besvc.capacitateparaelempleo.org.
    Incluye "/old/", que difiere de la URL escrita en el PDF de la prueba.
 */
export const INSCRIPTIONS_URL = '/old/api/inscriptions/TestReport';
