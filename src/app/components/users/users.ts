import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';
import { FilterUserPipe } from '../../pipes/filter-user-pipe';
import { FormsModule } from '@angular/forms';
import {User} from '../users/user.model';
interface UserCard {
  badge: string;
  name: string;
  id: string;
  phone: string;
  isActive: boolean;
}

@Component({
  selector: 'app-users',
  imports: [CommonModule,FilterUserPipe,FormsModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users implements OnInit {
   isDropdownOpen = false;
  activeTab = 'All';
  filterTabs = ['All', 'Active', 'In-Active', 'Left Out'];
  searchText = '';
  selectedUser: any = null;



  actualUserData: User[] = [];
constructor(private _userService: UserService) {}
  ngOnInit() {
    this.getUserData();
    }

/**
 * get the user data ;
 */
  getUserData(){
    this._userService.getAllUsers().subscribe((data: any) => {
      console.log(data);
      this.actualUserData=data.map((user:any) => ({
  ...user,
  badge:'ADMIN 01',
  isActive: true
}))
    })  
  }
  
/**
 * get the  selected user data
 */
shouldDisplayUser(selectedUser:any) {
  console.log(selectedUser);
    this.selectedUser = selectedUser;
}

goBack() {
  this.selectedUser = null;
}

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  addStaff() {
    console.log('Add Staff clicked');
    this.isDropdownOpen = false;
  }

  addStudent() {
    console.log('Add Student clicked');
    this.isDropdownOpen = false;
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  toggleStatus(user: UserCard) {
    user.isActive = !user.isActive;
  }

}
