import { Component, Input, OnInit } from '@angular/core';
import { User } from '../../interface/Users';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList implements OnInit {
  @Input() users: User[] = [];

  displayedColumns: string[] = ['id', 'nombre', 'apellido', 'email', 'acciones'];
  dataSource: User[] = [];

  ngOnInit() {
    this.dataSource = this.users;
  }

  ngOnChanges() {
    this.dataSource = this.users;
  }
}