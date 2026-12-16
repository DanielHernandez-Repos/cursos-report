import { TestBed } from '@angular/core/testing';
import { ErrorStateComponent } from './error-state.component';

describe('ErrorStateComponent', () => {
  it('muestra el mensaje y avisa al pulsar Reintentar', async () => {
    const fixture = TestBed.createComponent(ErrorStateComponent);
    // Simula lo que haría el componente padre al enviar el mensaje.
    fixture.componentRef.setInput('message', 'Sin conexión');

    // Cuenta cuántas veces el componente avisa.
    let retries = 0;
    fixture.componentInstance.retry.subscribe(() => retries++);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector('button')?.click();

    expect(page.textContent).toContain('Sin conexión');
    expect(retries).toBe(1);
  });
});
