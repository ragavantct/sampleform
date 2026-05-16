import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {

  users: any[] = [];
  searchEmail = "";
  ngOnInit() {

    this.users =
      JSON.parse(localStorage.getItem('users') || '[]');

    console.log(this.users);
  }
  filteredUsers() {
    return this.users.filter(user =>
      user.email.toLowerCase().includes(this.searchEmail.toLowerCase())
    );
  }

}     