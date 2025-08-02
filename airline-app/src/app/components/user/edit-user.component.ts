import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from './user.model';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.scss']
})
export class EditUserComponent implements OnInit {
  user: User;
  
  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.user = {
      id: 0, // Varsayılan değer
      firstName: '',
      lastName: '',
      email: '',
      passwordHash: '',
      phoneNumber: '',
      dateOfBirth: new Date(),
      role: ''
    };
  }

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.userService.getUser(id).subscribe(user => {
      this.user = user;
    });
  }

  saveUser(): void {
    if (this.user.id) {
      this.userService.updateUser(this.user).subscribe(() => {
        this.router.navigate(['/users']);
      });
    } else {
      this.userService.addUser(this.user).subscribe(() => {
        this.router.navigate(['/users']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
