import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../model/user';

@Injectable({
  providedIn: 'root'
})
export class LogServiceService {

  
  private baseUrl = 'http://localhost:5454/login';
  user:User[]=[];
  constructor(private http:HttpClient) { }

  loginUser(userEmail:string, userPassword:string): Observable<User> {
    console.log("User Email from ts file: "+userEmail+" User Password from Ts file: "+userPassword);
    return this.http.get<User>(`${this.baseUrl}/loginProcess/${userEmail}/${userPassword}`);
  }

}
