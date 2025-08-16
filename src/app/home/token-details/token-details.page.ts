import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { TextToSpeech } from '@ionic-native/text-to-speech/ngx';
import { LoadingController } from '@ionic/angular';
import { CommonService } from 'src/services/common.service';

@Component({
  selector: 'app-token-details',
  templateUrl: './token-details.page.html',
  styleUrls: ['./token-details.page.scss'],
  standalone:false,
  // encapsulation: ViewEncapsulation.Emulated
})
export class TokenDetailsPage implements OnInit {
  // currentTime: string = '';
  currentTime: Date = new Date();
  @Input() Token:string='----'
  @Input() Room:string='----'
  @Input() Doctor:string='Doctor'
  @Input() Department:string='Department'
  @Input() PatientName:string='Patient'
  @Input() Enquiry:string='-------'
  @Input() MRD:string='---'
  @Input() TokenCatId:string=''
  @Input() BillHdrId:string=''  
  @Input() DoctorImage:string=''
  LogoimageSrc: any;
  footerscrol: any;

  constructor(
    private tts: TextToSpeech,
    private comser:CommonService,
    private loader:LoadingController
  )
   {
      this.GetTvTokenHomePageData()
   }

  ngOnInit() {

    this.updateClock();
    
    this.justlck()
    this.getPhoto(this.DoctorImage)
  }


  updateClock(): void {
    setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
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
        // console.log(this.imageSrc);
        
        // await this.getHeaderHelpLineImageName(data.HeaderHelpLineImageName)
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


  
  footerimg:any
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


  async getHeaderLogoImageName(name:string){
    this.comser.GetPhoto(name).subscribe((response: any) => {
      const objectURL = URL.createObjectURL(response);
      console.log(objectURL);
      this.LogoimageSrc=objectURL
      
      return objectURL; // Bind this to an <img> tag
    }, error => {
      console.error("Error fetching image", error);
      return ''
    });
  }
  // updateClock(): void {
  //   setInterval(() => {
  //     const now = new Date();
  //     const hours = this.formatTime(now.getHours());
  //     const minutes = this.formatTime(now.getMinutes());
  //     const seconds = this.formatTime(now.getSeconds());
  //     this.currentTime = `${hours}:${minutes}:${seconds}`;
  //   }, 1000);
  // }

  // private formatTime(time: number): string {
  //   return time < 10 ? `0${time}` : `${time}`;
  // }

  justlck() {
    let count = 1; // Start from 1 since the first call is immediate
    const maxCount = 2; // Number of times to repeat
    const interval = 5000; // 3 seconds in milliseconds
  
    let room = this.Room.replace('-', '');
    let token = this.Token.replace('-', '')
    // Call immediately
    this.speakText('token number ' + token + ', room number ' + room);
  
    // Set interval for the remaining calls
    const speakInterval = setInterval(() => {
      if (count < maxCount) {
        this.speakText('token number ' + token + ', room number ' + room);
        
        this.Updatetokenreadstatus()
        count++;
        // if(count==3)
        // {
        // }
      } else {
        clearInterval(speakInterval); // Stop after 3 times
      }
    }, interval);
  }
  
  async Updatetokenreadstatus(){
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    // await loading.present();
    this.comser.UpdateTokenReadVoiceStatusAsync(this.BillHdrId,this.TokenCatId).subscribe((data:any)=>{
      // loading.dismiss();
      console.log(data);
      
      if(data.length>0)
      {
        // this.EmpId=0
        // this.doctors=data

        // public string SpecName { get; set; }
        // public string Doctor { get; set; }
        // public string PatientOpNo { get; set; }
        // public string BillCustomerName { get; set; }
        // public string BillGender { get; set; }
        // public int BillHdrId { get; set; }
        // public int TokenCatId { get; set; }
        // public string TokenReadVoiceStatus { get; set; }
        // public string RoomName { get; set; }
        // public string TokenNo { get; set; }
        // public string TokenCallStatus { get; set; }
        // public string HoldStatus { get; set; }
        // public string TokenReadStatus { get; set; }
        // public string RoomNo { get; set; }
      
   
      }
      else
      {
        // this.doctors=[]
      }
    },(error:any)=>{
      loading.dismiss()
    })
  }
  // speakText(text: string): void {
  //   const speech = new SpeechSynthesisUtterance();
  //   speech.text = text;
  //   speech.lang = 'en-US';
  //   speech.rate = 1;
  //   speech.pitch = 1;
  //   speech.volume = 1;
  
  //   window.speechSynthesis.speak(speech);
  // }
  speakText(text: string): void {
    this.tts
      .speak({
        text: text,
        locale: 'en-US',
        rate: 1,
      })
      .then(() => console.log('Speech finished'))
      .catch((error: any) => console.error('Error:', error));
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
