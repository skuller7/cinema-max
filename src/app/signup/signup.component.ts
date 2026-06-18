import { Component } from '@angular/core';
import { MatCard, MatCardActions, MatCardContent } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import Swal from 'sweetalert2';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    MatInputModule, MatCardContent, MatCard, MatFormFieldModule,
    MatOption, MatSelect, MatCardActions, MatCheckbox,
    MatRadioButton, MatRadioGroup, RouterLink, MatIcon, FormsModule
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    gender: ''
  };

  constructor(private api: ApiService) {}

  performSearch() {
    this.api.registerUser(this.user).subscribe({
      next: () => {
        swalWithBootstrapButtons.fire({
          title: 'Account has been successfully created!',
          icon: 'success'
        });
        this.user = { firstName: '', lastName: '', email: '', password: '', phone: '', address: '', gender: '' };
      },
      error: (err) => {
        const msg = err.status === 409 ? 'Email is already in use.' : 'Something went wrong. Please try again.';
        swalWithBootstrapButtons.fire({ title: 'Error', text: msg, icon: 'error' });
      }
    });
  }
}

const swalWithBootstrapButtons = Swal.mixin({
  customClass: {
    confirmButton: 'btn btn-success',
    cancelButton: 'btn btn-danger'
  },
  buttonsStyling: false
});
