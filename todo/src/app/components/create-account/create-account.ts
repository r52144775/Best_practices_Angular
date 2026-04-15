import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountManagement } from '../../services/account-management';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-account',
  imports: [FormsModule , CommonModule],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css',
})
export class CreateAccount {
  constructor(private accountManagement : AccountManagement ,public route: Router) {
  }

  public mail : string ='';

  public password : string = '';
  public confirmationPassword : string ='';

  public messageError : string = '' ;


 public checkMail() :boolean{
  if(this.mail.length === 0){
    this.messageError ="mail must not be empty ";
    return false ;
  }
  if( this.mail.indexOf("@")===-1){
    this.messageError ="mail must contain @";
    return false ;
  }
   if( this.mail.indexOf(".ma")===-1){
    this.messageError ="mail must contain .ma";
    return false ;
  }
  return true ;
 }

 public checkPassword() :boolean{

  if(this.password.length<8){
    this.messageError ="passw must be at lest 8 caracters";
    return false;
  }
  if(this.confirmationPassword !== this.password){
    this.messageError ="passw and confirmation must be same ";
    return false;
  }
  return true ;
 }




  public createAccount()  {

    if( this.checkMail()   && this.checkPassword()  ){
      this.messageError = '';
      this.accountManagement.createAccount(this.mail,this.password).then((userCredentials)=> {
       const user =userCredentials.user;
        console.log(user)
        this.route.navigate(['auth'])
      }).catch((error) => {
        const errorMessage = error.message;
        const errorCode = error.code;

        console.log(errorMessage);
      })
    }


  }

}
