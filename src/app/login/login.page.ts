import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { AuthService } from 'src/services/auth.service';
import { CommonService } from 'src/services/common.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone:false
})
export class LoginPage implements OnInit {
  Storedurl:boolean=false
  StoredLocation:boolean=false


  constructor(
    private loader:LoadingController,
    private comser:CommonService,
    private authser:AuthService,
    private router:Router
  ) {
    // this.AutoLogin()

    this.fetchUrlFromLocalStorage()
    this.CheckDEviceConfiguration()
    // alert("welocmm")
   }

  ngOnInit() {

  }


  Login(){
    if(this.Storedurl)
    {
      if(this.StoredLocation)
      {

        this.router.navigate(['home/all-token'])
      }
      else
      {
        Swal.fire('Device Configuration not found','','error')
        this.ChangeConfig()
      }
    }
    else
    {
      Swal.fire('Url Not found ','','error')
      this.ChangeConfig()
    }
  }

 ChangeConfig(){
  this.router.navigate(['config'])
 }


 fetchUrlFromLocalStorage(){
  if(localStorage.getItem('url'))
    {

      let url = localStorage.getItem('url'); 
      this.Storedurl=true
    }// Check if there's a URL in localStorage
    else
    {
      this.Storedurl=false
    }

 }


 CheckDEviceConfiguration(){
  if(localStorage.getItem('DeviceConfig'))
    {
      let decrypted = localStorage.getItem('DeviceConfig')
      if(decrypted!=null)
      {
console.log('sdfsdfsdfsdf');

        let data  = this.authser.Decrypt(decrypted)
        
        this.StoredLocation=true
        return
      }
      
      this.StoredLocation=false
      }
      else
      {
        this.StoredLocation=false
      }

 }
}
