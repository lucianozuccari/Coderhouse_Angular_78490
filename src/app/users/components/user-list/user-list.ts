import { Component, Input } from '@angular/core';
import { User } from '../../interface/Users';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  @Input() users: User[] = [];
}
