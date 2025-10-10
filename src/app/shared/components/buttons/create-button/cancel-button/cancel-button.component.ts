import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-cancel-button',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <button 
      mat-button
      type="button"
      (click)="onClick()">
      <mat-icon>{{ icon || 'cancel' }}</mat-icon>
      {{ text  }}
    </button>
  `,
  styles: [`
    button[mat-button] {
      background: #f3f4f6 !important;
      color: #374151 !important;
      border-radius: 8px;
      padding: 0 20px;
      border: 1px solid #e2e8f0;
      
      &:disabled {
        background: #cbd5e1 !important;
        color: #94a3b8 !important;
      }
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

export class CancelButtonComponent {
  /** Texto que muestra el botón */
  @Input() text: string = 'Cancelar';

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
