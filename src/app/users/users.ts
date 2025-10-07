import { Component } from '@angular/core';
import { User } from './interface/Users';


@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  nombre: string = '';
  apellido: string = '';
  edad: number = 30;

  users: User[] = [
    { nombre: 'Ana', apellido: 'Gómez' },
    { nombre: 'Luis', apellido: 'Martínez' },
    { nombre: 'María', apellido: 'López' }
  ];

  cargarUsuario() {
    this.nombre = 'Carlos';
    this.apellido = 'Pérez';
    this.edad = 35;
  }
}
