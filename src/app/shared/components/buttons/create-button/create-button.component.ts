import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-create-button',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <button 
      mat-button
      (click)="onClick()">
      <mat-icon>{{ icon || 'add' }}</mat-icon>
      {{ text  }}
    </button>
  `,
  styles: [`
    button[mat-button] {
      background: #980f0f !important;
      color: white !important;
      border-radius: 8px;
      padding: 0 20px;
      transition: background 0.3s ease; /* Animación suave */
      border: 1px solid #700c0cff;
      
      &:disabled {
        background: #cbd5e1 !important;
        color: #94a3b8 !important;
      }
    }
    button[mat-button]:hover:not(:disabled) {
    background: #cc0f0fff !important; /* Color más claro/oscuro al pasar el mouse */
    // background: #ffffffff !important;
    // color: #980f0f !important;
    // border: 1px solid #ffffffff;
    }
    mat-icon {
      width: 16px !important;
      height: 16px !important;
      font-size: 16px !important;
      line-height: 16px !important;
      vertical-align: middle;
    }
    `]
})

export class CreateButtonComponent {
  /** Texto que muestra el botón */
  @Input() text: string = 'Crear';

  /** Función que se ejecuta al hacer click */
  @Input() clickHandler!: () => void;

  /** Nombre del icono material a mostrar (opcional) */
  @Input() icon?: string;

  onClick() {
    if (this.clickHandler) {
      this.clickHandler();
    }
  }
}
