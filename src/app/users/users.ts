import { Component } from '@angular/core';
import { User } from './interface/Users';


@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users {
  users: User[] = [
    { id: 1, nombre: 'Ana', apellido: 'Gómez', email: 'anita_cool@hotmail.com' },
    { id: 2, nombre: 'Luis', apellido: 'Martínez', email: 'luisito123@yahoo.com' },
    { id: 3, nombre: 'María', apellido: 'López', email: 'mary_flowers@gmail.com' },
    { id: 4, nombre: 'Carlos', apellido: 'Sánchez', email: 'carlitos_gamer@outlook.com' },
    { id: 5, nombre: 'Elena', apellido: 'Rodríguez', email: 'ele_sunshine@gmail.com' }
  ];

  onUserCreated(newUser: User) {
    this.users = [...this.users, newUser]; // Agrega el nuevo usuario
  }
}
