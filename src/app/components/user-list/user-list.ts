import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
  imports: [NgFor, NgIf, FormsModule]
})
export class UserList implements OnInit {

  users: User[] = [];
  selectedUser: User | null = null;

  loadingSave = false;
  errorMsg: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAll().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('Error cargando usuarios', err);
        this.errorMsg = 'No se pudieron cargar los usuarios.';
      }
    });
  }

  newUser(): void {
    this.errorMsg = null;
    this.selectedUser = {
      userId: 0,
      firstName: '',
      lastName: '',
      email: '',
      gender: '',
      lastConnectedAddress: ''
    };
  }

  selectUser(user: User): void {
    this.errorMsg = null;
    this.selectedUser = { ...user };
  }

  // 👇 ACÁ va la validación simple
  save(): void {
    if (!this.selectedUser) return;

    // VALIDACIÓN: todos los campos obligatorios
    if (
      !this.selectedUser.firstName?.trim() ||
      !this.selectedUser.lastName?.trim() ||
      !this.selectedUser.email?.trim() ||
      !this.selectedUser.gender?.trim() ||
      !this.selectedUser.lastConnectedAddress?.trim()
    ) {
      this.errorMsg = '⚠️ Todos los campos son obligatorios.';
      return;
    }

    this.errorMsg = null;
    this.loadingSave = true;

    if (this.selectedUser.userId) {
      const id = this.selectedUser.userId;

      this.userService.update(id, this.selectedUser).subscribe({
        next: () => {
          this.loadingSave = false;
          this.selectedUser = null;
          this.loadUsers();
        },
        error: (err) => {
          console.error('Error al actualizar', err);
          this.loadingSave = false;
          this.errorMsg = 'No se pudo actualizar.';
        }
      });

      return;
    }

    this.userService.create(this.selectedUser).subscribe({
      next: () => {
        this.loadingSave = false;
        this.selectedUser = null;
        this.loadUsers();
      },
      error: (err) => {
        console.error('Error al crear', err);
        this.loadingSave = false;
        this.errorMsg = 'No se pudo crear.';
      }
    });
  }

  deleteUser(user: User): void {
    if (!user.userId) return;
    console.log(user);
    
    this.errorMsg = null;

    this.userService.delete(user.userId).subscribe({
      next: () => {
        if (this.selectedUser && this.selectedUser.userId === user.userId) {
          this.selectedUser = null;
        }
        this.loadUsers();
      },
      error: (err) => {
        console.error('Error al borrar', err);
        this.errorMsg = 'No se pudo borrar.';
      }
    });
  }
}
