import { Component } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { AuthService } from 'src/services/auth.service';
import { CommonService } from 'src/services/common.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  footerscrol:string=''
  
  Ads:any[]=[]

  constructor(
    private comser:CommonService,
    private loader:LoadingController,
    private authser:AuthService
  ) {
    // this.GetTvTokenHomePageData()
    this.getdeviceid()
  }

  
  async getadsbydeviceid(dev:any){
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    // await loading.present();
    this.comser.GetAdsAsync(dev).subscribe(async (data:any)=>{
      loading.dismiss();
      console.log(data);
      
      if(data.Status==200)
      {
      
      //   {
      //     "Id": 41,
      //     "Title": "im1",
      //     "Description": "sgsg",
      //     "Url": "/ad/6388067558538059360496b307-a81b-420b-8a3c-376acfe78578.jpg",
      //     "DisplayLimit": null,
      //     "IsFullscreen": 0,
      //     "AdType": "Image"
      // }
        this.Ads = data.Data.filter((x:any)=>x.AdType=='Scroll')
          if(data.Data.length>0)
          {
          console.log(this.Ads);
          this.GetAllAds()
          }
          else
          {
                setTimeout(() => {
            this.getadsbydeviceid(dev);
          }, 5000);
        }
   
      }
      else
      {
        Swal.fire(data.Message,'','error')
        // this.doctors=[]
      }
    },(error:any)=>{
      loading.dismiss()
    })
  }

  DeviceId:any
  async getdeviceid()
{
  if (localStorage.getItem('DoctorTvTokenDeviceConfig')) {
    let data = localStorage.getItem('DoctorTvTokenDeviceConfig');
    if (data != null) {
      let decrypted = this.authser.Decrypt(data);
      this.DeviceId =  decrypted.DeviceId
      // '05439f2e39b16065';

      // decrypted.DeviceId
      if (this.DeviceId) {
        this.getadsbydeviceid(this.DeviceId)
      }}}
}

currentAdIndex = 0;
GetAllAds() {
  if (!this.Ads || this.Ads.length === 0) return;

  this.currentAdIndex = 0;
  this.showNextAd();
}

showNextAd() {
  this.footerscrol = this.Ads[this.currentAdIndex].Description;
  console.log(this.footerscrol);

  setTimeout(() => {
    this.currentAdIndex++;

    if (this.currentAdIndex >= this.Ads.length) {
      this.currentAdIndex = 0; // restart from first ad
    }

    this.showNextAd();
  }, 30000); // 10 seconds
}


  
  imageSrc: any
  footerimg:any
  helplineimg:any

  async getHeaderLogoImageName(name:string){
    this.comser.GetPhoto(name).subscribe((response: any) => {
      const objectURL = URL.createObjectURL(response);
      console.log(objectURL);
      this.imageSrc=objectURL
      
      return objectURL; // Bind this to an <img> tag
    }, error => {
      console.error("Error fetching image", error);
      return ''
    });
  }
  async getHeaderHelpLineImageName(name:string){
    this.comser.GetPhoto(name).subscribe((response: any) => {
      const objectURL = URL.createObjectURL(response);
      console.log(objectURL);
      this.helplineimg=objectURL
      
      return objectURL; // Bind this to an <img> tag
    }, error => {
      console.error("Error fetching image", error);
      return ''
    });
  }
  async getFooterCompanyLogo(name:string){
    this.comser.GetPhoto(name).subscribe((response: any) => {
      const objectURL = URL.createObjectURL(response);
      console.log(objectURL);
      this.footerimg=objectURL
      
      return objectURL; // Bind this to an <img> tag
    }, error => {
      console.error("Error fetching image", error);
      return ''
    });
  }

  async GetTvTokenHomePageData(){
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    await loading.present();
    this.comser.GetTvTokenHomePageData().subscribe(async (data:any)=>{
      loading.dismiss();
      console.log(data);
      
      if(data!=null)
      {
      //   {
      //     "FooterCompanyLogo": "logo.jpg",
      //     "FooterScrollContent": "WELCOME TO MEDICAL CENTRE \"CARE\" AND \"CURE\" STAY HEALTHY & SAFE!",
      //     "HeaderHelpLineImageName": "helpline.jpg",
      //     "HeaderLogoImageName": "logo.jpg"
      // }
      console.log(data.HeaderLogoImageName);
      
         await this.getHeaderLogoImageName(data.HeaderLogoImageName)
        console.log(this.imageSrc);
        
        await this.getHeaderHelpLineImageName(data.HeaderHelpLineImageName)
        await this.getFooterCompanyLogo(data.FooterCompanyLogo)
        this.footerscrol =  data.FooterScrollContent
        // this.imageSrc = this.getPhoto(data.HeaderLogoImageName)
      
   
      }
      else
      {
        // this.doctors=[]
      }
    },(error:any)=>{
      loading.dismiss()
    })
  }

  ngOnInit() {
    // this.getPhoto('logo.jpg')
    // this.getPhotoooter('logo.jpg')
    // this.getPhotohelpline('helpline.jpg')
  }





  
  
}
