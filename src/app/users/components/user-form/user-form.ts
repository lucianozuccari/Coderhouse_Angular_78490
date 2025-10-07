import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: false,
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
})
export class UserForm {
  public userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      apellido: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  // Getters para usar en la plantilla
  get nombre(): AbstractControl | null {
    return this.userForm.get('nombre');
  }

  get apellido(): AbstractControl | null {
    return this.userForm.get('apellido');
  }

  get email(): AbstractControl | null {
    return this.userForm.get('email');
  }

  onsubmit() {
    console.log('Formulario enviado');
    if (this.userForm.valid) {
      console.log(this.userForm.value);
    } else {
      // Marcar todos como touched para que se muestren los errores
      this.userForm.markAllAsTouched();
      console.log('Formulario no válido');
    }
  }
}
