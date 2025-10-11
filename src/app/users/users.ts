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
    { id: 1100563200000, nombre: 'Alyx', apellido: 'Vance', email: 'alyx@hl2.com' },
    { id: 217728000000, nombre: 'Luciano', apellido: 'Zuccari', email: 'lucianozuccari@gmail.com' },
    { id: 911606400000, nombre: 'Gordon', apellido: 'Freeman', email: 'half-life@valve.com'},
    { id: 1760123054273, nombre: 'Barney', apellido: 'Calhoun', email: 'barney_gamer@uol.com.ar' },
    { id: 474336000000, nombre: 'Samantha', apellido: 'gavilan', email: 'sammybox@gmail.com' },
    { id: 1191888000, nombre: 'glados', apellido: '1.0', email: 'glados@aperture.com' },
    { id: 1303084800, nombre: 'Wheatley', apellido: 'Core', email: 'wheatley@portal.com' }
  ];

  onUserCreated(newUser: User) {
    this.users = [...this.users, newUser];
  }

  onUserDeleted(userId: number) {
    this.users = this.users.filter(u => u.id !== userId);
  }
}