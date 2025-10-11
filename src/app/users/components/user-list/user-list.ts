import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { User } from '../../interface/Users';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList implements OnInit {
  @Input() users: User[] = [];
  @Output() userDeleted = new EventEmitter<number>();

  displayedColumns: string[] = ['id', 'nombre', 'apellido', 'email', 'acciones'];
  dataSource: User[] = [];

  isModalVisible = false;
  isDeleting = false;
  userToDelete: User | null = null;

  

  ngOnInit() {
    this.dataSource = this.users;
  }

  ngOnChanges() {
    this.dataSource = this.users;
  }

  onEdit(user: User) {
    alert('Under Development - Editar usuario: ' + user.nombre + ' ' + user.apellido);
  }

  onDelete(user: User) {
    this.userToDelete = user;
    this.isModalVisible = true;
  }

  closeModal() {
    if (!this.isDeleting) {
      this.isModalVisible = false;
      this.userToDelete = null;
    }
  }

  confirmDelete() {
    if (this.userToDelete) {
      this.isDeleting = true;
      
      setTimeout(() => {
        this.userDeleted.emit(this.userToDelete!.id);
        
        this.isDeleting = false;
        this.isModalVisible = false;
        this.userToDelete = null;
      }, 500);
    }
  }

  getConfirmMessage(): string {
    if (this.userToDelete) {
      return `¿Estás seguro de que deseas eliminar al usuario ${this.userToDelete.nombre} ${this.userToDelete.apellido}?`;
    }
    return '¿Estás seguro de que deseas eliminar este usuario?';
  }
}