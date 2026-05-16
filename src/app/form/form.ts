import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  name = '';
  email = '';
  phone = '';
  age = '';

  addUser() {

    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push({
      name: this.name,
      email: this.email,
      phone: this.phone,
      age: this.age,
    });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Data Saved');

  }
  clearForm() {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.age = '';
  }
}