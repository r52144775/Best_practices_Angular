import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountManagement } from '../../services/account-management';

@Component({
  selector: 'app-authentification',
  imports: [FormsModule , CommonModule],
  templateUrl: './authentification.html',
  styleUrl: './authentification.css',
})
export class Authentification {
  constructor(public accountManagement : AccountManagement ){

  }

public mail : string ='';

public password : string ='';
public messageError : string ='';




 public Authenticate(){

  this.accountManagement.authenticate(this.mail, this.password).then((userCredentials)=> {
     this.messageError = '';

  const user  = userCredentials.user ;

    console.log(user);
  }).catch((error)=>{
    // console.log(error.message);
    this.messageError="revoit tes credentials "
  })


  }


}



