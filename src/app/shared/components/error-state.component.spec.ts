/*
  Archivo: error-state.component.spec.ts
  Qué hace: comprueba que se muestre el mensaje de error y que el botón avise al componente padre.
  Lo usa: el comando "npm test".
  Buena práctica: prueba el componente aislado, revisando su entrada (input) y su salida (output).
*/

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
    await fixture.whenStable(); // espera a que se pinte

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector('button')?.click(); // pulsa "Reintentar"

    expect(page.textContent).toContain('Sin conexión');
    expect(retries).toBe(1); // avisó exactamente una vez
  });
});
