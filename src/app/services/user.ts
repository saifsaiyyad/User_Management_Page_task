import { HttpClient, HttpContext } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http:HttpClient) {}

/**
 * get all users
 */
getAllUsers(){
  return this.http.get('https://jsonplaceholder.typicode.com/users'); 

}
}
