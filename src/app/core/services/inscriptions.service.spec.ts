import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { INSCRIPTIONS_URL } from '../config/api.config';
import { Inscription, InscriptionsResponse } from '../models/inscriptions.models';
import { InscriptionsService } from './inscriptions.service';

// Inscripción válida de ejemplo; cada caso cambia solo lo que quiere probar.
const validInscription: Inscription = {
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

describe('InscriptionsService', () => {
  let service: InscriptionsService;
  let http: HttpTestingController;

  // Se ejecuta antes de cada caso.
  beforeEach(() => {
    TestBed.configureTestingModule({
      // El segundo provider sustituye la red real por una simulada.
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(InscriptionsService);
    http = TestBed.inject(HttpTestingController);
  });

  // Comprueba que no quedaron peticiones sin responder.
  afterEach(() => http.verify());

  it('descarta los cursos sin nombre o sin sector', async () => {
    const response: InscriptionsResponse = {
      email: 'persona@ejemplo.com',
      people: [],
      inscriptions: [
        validInscription,
        { ...validInscription, course: { ...validInscription.course, name: '   ' } },
        {
          ...validInscription,
          course: { ...validInscription.course, sector: { id: 1, name: '', colorTheme: '' } },
        },
      ],
    };

    const result = firstValueFrom(service.getInscriptions());
    http.expectOne(INSCRIPTIONS_URL).flush(response); // flush = respuesta simulada

    expect((await result).inscriptions).toEqual([validInscription]);
  });

  it('entrega un mensaje claro cuando el servidor falla', async () => {
    const result = firstValueFrom(service.getInscriptions());
    http.expectOne(INSCRIPTIONS_URL).flush(null, { status: 500, statusText: 'Error' });

    await expect(result).rejects.toThrow('error (500)');
  });
});
