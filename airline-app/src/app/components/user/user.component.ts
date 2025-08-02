import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User } from './user.model'; // Kullanıcı modelinizin yolu

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(
      (data: User[]) => {
        this.users = data;
      },
      (error) => {
        console.error('Error fetching users:', error);
      }
    );
  }

  addUser(): void {
    this.selectedUser = { id: 0, firstName: '', lastName: '', email: '', passwordHash: '', phoneNumber: '', dateOfBirth: new Date(), role: '' }; // Varsayılan değerler
  }

  editUser(id: number): void {
    this.userService.getUser(id).subscribe(
      (user: User) => {
        this.selectedUser = user;
      },
      (error) => {
        console.error('Error fetching user:', error);
      }
    );
  }

  saveUser(): void {
    if (this.selectedUser) {
      if (this.selectedUser.id) {
        this.userService.updateUser(this.selectedUser).subscribe(
          () => {
            this.loadUsers();
            this.cancel();
          },
          (error) => {
            console.error('Error updating user:', error);
          }
        );
      } else {
        this.userService.addUser(this.selectedUser).subscribe(
          () => {
            this.loadUsers();
            this.cancel();
          },
          (error) => {
            console.error('Error adding user:', error);
          }
        );
      }
    }
  }

  deleteUser(id: number): void {
    this.userService.deleteUser(id).subscribe(
      () => {
        this.loadUsers();
      },
      (error) => {
        console.error('Error deleting user:', error);
      }
    );
  }

  cancel(): void {
    this.selectedUser = null;
  }
}
