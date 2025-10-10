import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Users } from './users';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { SharedModule } from '../shared/shared-module';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { MatIconModule } from '@angular/material/icon';
import { DeleteConfirmModalComponent } from '../shared/components/modals/delete-confirm-modal/delete-confirm-modal.component';



@NgModule({
  declarations: [
    Users,
    UserList,
    UserForm
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    SharedModule,
    MatIconModule,
    DeleteConfirmModalComponent
  ],
  exports: [
    Users
  ]
})
export class UsersModule { }
