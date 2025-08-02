import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../user/user.model';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.scss']
})
export class AddUserComponent implements OnInit {
  user: User = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    passwordHash: '',
    phoneNumber: '',
    dateOfBirth: new Date(),
    role: 'User' // Varsayılan rol
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // Başlangıçta yapılacak işlemler
  }

  saveUser(form: NgForm): void {
    if (form.valid) {
      this.userService.addUser(this.user).subscribe(
        response => {
          console.log('User added successfully:', response);
          form.reset(); // Formu temizle
          this.user = { // Yeni bir kullanıcı nesnesi oluştur
            id: 0,
            firstName: '',
            lastName: '',
            email: '',
            passwordHash: '',
            phoneNumber: '',
            dateOfBirth: new Date(),
            role: 'User'
          };
        },
        error => {
          console.error('Error adding user:', error);
        }
      );
    }
  }

  cancel(): void {
    console.log('User addition canceled.');
  }
}
