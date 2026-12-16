import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { INSCRIPTIONS_URL } from '../../core/config/api.config';
import { InscriptionsPageComponent } from './inscriptions-page.component';

describe('InscriptionsPageComponent', () => {
    it('pasa de carga a error y, al reintentar, a lista vacía', async () => {
        TestBed.configureTestingModule({
            // Red simulada: ninguna petición sale a internet.
            providers: [provideHttpClient(), provideHttpClientTesting()],
        });
        const fixture = TestBed.createComponent(InscriptionsPageComponent); // crea la página
        const http = TestBed.inject(HttpTestingController); // controla la red falsa
        const page = fixture.nativeElement as HTMLElement; // su HTML

        await fixture.whenStable(); // espera a que se pinte
        expect(page.textContent).toContain('Cargando');

        // Primer intento: el servidor falla.
        http.expectOne(INSCRIPTIONS_URL).flush(null, { status: 500, statusText: 'Error' });
        await fixture.whenStable();
        expect(page.textContent).toContain('error (500)');

        // Segundo intento: responde bien, pero sin inscripciones.
        page.querySelector('button')?.click(); // pulsa "Reintentar"
        http.expectOne(INSCRIPTIONS_URL).flush({ email: '', people: [], inscriptions: [] });
        await fixture.whenStable();
        expect(page.textContent).toContain('No hay inscripciones');

        http.verify(); // confirma que no quedaron peticiones pendientes
    });
});