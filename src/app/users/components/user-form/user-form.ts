import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { User } from '../../interface/Users';

@Component({
  selector: 'app-user-form',
  standalone: false,
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
})
export class UserForm {
  @Output() userCreated = new EventEmitter<User>();
  
  public userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      apellido: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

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
    if (this.userForm.valid) {
      const newUser: User = {
        id: Date.now(), // Genera un ID temporal
        nombre: this.userForm.value.nombre,
        apellido: this.userForm.value.apellido,
        email: this.userForm.value.email
      };
      
      this.userCreated.emit(newUser);
      this.userForm.reset(); // Limpia el formulario
      console.log('Usuario creado:', newUser);
    } else {
      this.userForm.markAllAsTouched();
      console.log('Formulario no válido');
    }
  }
}