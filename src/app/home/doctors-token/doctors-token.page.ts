import { Component, Input, OnInit } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { CommonService } from 'src/services/common.service';

@Component({
  selector: 'app-doctors-token',
  templateUrl: './doctors-token.page.html',
  styleUrls: ['./doctors-token.page.scss'],
  standalone:false
})
export class DoctorsTokenPage implements OnInit {

  @Input() Token:string='---'
  @Input() Room:string='---'
  @Input() Doctor:string='Doctor'
  @Input() Department:string='Department'
  @Input() DoctorImage:string=''
  @Input() CalledToken:boolean=false

  constructor(
    private loader:LoadingController,
    private comser:CommonService
  ) { }

  ngOnInit() {
    this.getPhoto(this.DoctorImage)
    console.log(this.CalledToken);
    
  }

  imageSrc: any
  
  async getPhoto(name:string){
    this.comser.GetPhoto(name).subscribe((response: any) => {
      const objectURL = URL.createObjectURL(response);
      this.imageSrc = objectURL; // Bind this to an <img> tag
    }, error => {
      console.error("Error fetching image", error);
    });
  }

}
