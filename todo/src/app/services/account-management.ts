import { Injectable } from '@angular/core';
import { Auth, authState, signOut, user } from '@angular/fire/auth';
import {  createUserWithEmailAndPassword , signInWithEmailAndPassword, User  } from 'firebase/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountManagement {

 user$: Observable<User | null>

  constructor(private auth: Auth) {
    this.user$ = user(this.auth)
  }



  createAccount(email:string , password:string){
    return createUserWithEmailAndPassword(this.auth , email , password)

  }


  authenticate(email:string , password : string ){
   return signInWithEmailAndPassword(this.auth , email ,password)
  }

  logout(){
    return signOut(this.auth)
  }
}
