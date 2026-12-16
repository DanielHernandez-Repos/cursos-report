import { TestBed } from '@angular/core/testing';
import { Inscription } from '../../../core/models/inscriptions.models';
import { InscriptionCardComponent } from './inscription-card.component';

const inscription: Inscription = {
    courseId: 100085,
    inscripcionDate: '2022-09-06T14:22:36',
    certificationDate: '2022-11-18T13:46:31',
    advance: 43,
    scoreCourse: 10,
    folioCertificate: 'folio-de-prueba',
    anyTest: true,
    course: {
        name: 'Curso sin imagen',
        sector: { id: 1, name: 'Agropecuario', colorTheme: '#35A959' },
    },
};

//Crea la tarjeta con los datos indicados y devuelve su HTML.
async function renderCard(data: Inscription): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(InscriptionCardComponent);
    fixture.componentRef.setInput('inscription', data);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
}

describe('InscriptionCardComponent', () => {
    it('usa un reemplazo cuando el curso no trae imagen', async () => {
        const card = await renderCard(inscription);

        expect(card.querySelector('img')).toBeNull();
        expect(card.textContent).toContain('Sin imagen');
    });

    it('muestra la certificación solo con el curso completo', async () => {
        const incomplete = await renderCard(inscription);
        const complete = await renderCard({ ...inscription, advance: 100 });

        expect(incomplete.textContent).not.toContain('Certificación');
        expect(complete.textContent).toContain('Certificación');
    });
});