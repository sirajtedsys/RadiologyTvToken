import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TextToSpeech } from '@ionic-native/text-to-speech/ngx';
import { LoadingController } from '@ionic/angular';
import { AppConfig } from 'src/class/AppConfig';
import { AuthService } from 'src/services/auth.service';
import { CommonService } from 'src/services/common.service';
// import { WebSocketSubject } from 'rxjs/webSocket';
import { WebSocketService } from 'src/services/web-socket.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-all-token',
  templateUrl: './all-token.page.html',
  styleUrls: ['./all-token.page.scss'],
  standalone:false
})
export class AllTokenPage implements OnInit,AfterViewInit {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  
  autoScrollDirection: 'forward' | 'backward' = 'forward';
  autoScrollInterval: any;




CurrentAdImage:any
  // private socket :WebSocket
  // private socket$: WebSocketSubject<any>;
  viewType:string='token'  // details //token  //ads

  ShowType:string='doc'   //doc   //ads

  DeviceId:string=''


  // Ads=['doctors.png','video1.mp4','video2.mp4','logo.jpg']

  SelectedToken  :string='0'
  SelectedRoom  :string='0'
  SelectedDoctor  :string='Doctor Name'
  SelectedDepartment  :string='Department name'
  SelectedPatientName  :string=''
  SelectedEnquiry  :string=''
  SelectedMRD  :string=''
  SelectedCatId:string=''
  SelectedBillHdrId:string=''
  SelectedDoctorImage:string=''
  
  sanitizedUrl!: SafeResourceUrl;
  

  doctors:any[]=[]
  Appconfig = new AppConfig()

  AdImage:any
  AdVideo:any

  private socketSubscription: any;
  footerscrol: string='';



  constructor(
    private loader:LoadingController,
    private comser:CommonService,
    private authser:AuthService,
    private webSocketService:WebSocketService,
    private tts:TextToSpeech,
    private sanitizer: DomSanitizer
  ) 
  { 
    this.GetTvTokenHomePageData()
    // this.GetAllAds()
    // this.socket = new WebSocket(this.Appconfig.websocket);
    // this.socket$ = new WebSocketSubject(this.appconfig.websocket);
  }



    getYouTubeId(url: string): string | null {
  const regExp = /(?:youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([^#&?]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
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

 


  // ngOnInit() {
  //   // this.speakText('Welcome to the Smart TV app!')
  // }

  ngOnInit() {
    this.getsettings()
    this.GetDeviceId();
    // this.justlck()
    
this.doctors=[
  {Doctor:'dr Sirajudheen paleth rangattoor',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',PROFILE_PIC:'doctor.png'},
  {Doctor:'bbbbbbb',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PROFILE_PIC:'doctor.png',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',},
  {Doctor:'ccccccc',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PROFILE_PIC:'doctor.png',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',},
  {Doctor:'ddddddd',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PROFILE_PIC:'doctor.png',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',},
  {Doctor:'eeeeeeee',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PROFILE_PIC:'doctor.png',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',},
  // {Doctor:'ffffffff',TokenNo:'20',RoomNo:'r-34',SpecName:'Opthalmology',PROFILE_PIC:'doctor.png',PatientOpNo:'8765',BillCustomerName:'sirajudheen p ',}
]
console.log(this.doctors);

    
  }



  ngAfterViewInit() {
    // setTimeout(() => {
    //   if (this.doctors.length >= 4) {
    //     this.startAutoScroll();
    //   }
    // }, 100); // small delay ensures DOM is rendered
  }
  

  startAutoScroll() {
    const container = this.scrollContainer.nativeElement;
    console.log(container);
    
    const delay = 10000;
    const scrollAmount = container.offsetWidth; // width of the visible area
  
    // Only scroll if scrollable
    if (container.scrollWidth <= container.clientWidth) {
      console.log('returned');
      
      return;
    }
  
    this.autoScrollInterval = setInterval(() => {
      const maxScrollLeft = container.scrollWidth - container.clientWidth;
  
      if (this.autoScrollDirection === 'forward') {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  
        // If reached or passed end, reverse
        if (container.scrollLeft + scrollAmount >= maxScrollLeft) {
          this.autoScrollDirection = 'backward';
        }
      } else {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  
        // If reached start, reverse
        if (container.scrollLeft - scrollAmount <= 0) {
          this.autoScrollDirection = 'forward';
        }
      }
    }, delay);
  }
  


  ngOnDestroy() {
    // Clean up WebSocket connection when the component is destroyed
    this.webSocketService.closeConnection();


    // if (this.autoScrollInterval) {
    //   alert(3)
    //   clearInterval(this.autoScrollInterval);
    // }
  }

  async CheckTokenReadstatus(data: any) {
    let unread = data.filter((x: any) => x.TokenReadVoiceStatus !== 'N');
    console.log(unread);
    if(unread.length>0)
    {

      await this.OnDoctorClick(unread[0]);
    }
    // for (let i = 0; i < unread.length; i++) {

        // Introduce a small delay before processing the next token
        // await new Promise(resolve => setTimeout(resolve, 18000)); // 2-second delay
    
}


  GetDeviceId() {
    if (localStorage.getItem('DeviceConfig')) {
      let data = localStorage.getItem('DeviceConfig');
      if (data != null) {
        let decrypted = this.authser.Decrypt(data);
        this.DeviceId =  decrypted.DeviceId
        // '05439f2e39b16065';

        // decrypted.DeviceId
         if (this.DeviceId) {
          this.getadsbydeviceid(this.DeviceId)
          
          console.log('DeviceId:','05439f2e39b16065');
          // this.GetTokenPatientInfoDataTableAsync(this.DeviceId)
          // this.GetDoctorRoomInfoDataTableAsync(this.DeviceId)
          // return
          this.webSocketService.connect(this.DeviceId);

          // Subscribe to the WebSocket updates
          this.socketSubscription = this.webSocketService.updatedDoctors$.subscribe(
            (data:any) => {
              if (data!=null) {
                console.log('Updated doctors:', data);
                this.doctors = data;
                console.log(this.doctors);
                
                // this.doctors[0].PROFILE_PIC = 'ladynew.jpg'
                console.log(this.doctors);
                // let bal = 5-this.doctors.length
                // console.log(bal);
                // for(let i=0;i<bal;i++)
                // {
                //   let d  = {ROOM_NO:'--',TOKEN:'--'}
                //   this.doctors.push(d)
                // }
                // this.CheckSingleData(data.Data)
                // this.CheckSingleData(data)
                this.CheckTokenReadstatus(data)
              }
            },
            (error) => {
              console.error('Error receiving WebSocket data:', error);
            }
          );
        }
      }
    }
  }

  timeoutId:any

  async OnDoctorClick(items: any) {
    this.SelectedDepartment = items.SpecName;
    this.SelectedToken = items.TokenNo;
    this.SelectedDoctor = items.Doctor;
    this.SelectedRoom = items.RoomNo;
    this.SelectedPatientName = items.BillCustomerName;
    this.SelectedCatId = items.TokenCatId
    this.SelectedBillHdrId = items.BillHdrId
    // this.SelectedEnquiry = items.Enq;
    this.SelectedMRD = items.PatientOpNo;
    this.SelectedDoctorImage = items.PROFILE_PIC
    this.viewType = 'details';
    // items.TokenCalled=true

    //setting and adding a variable TokenCalled to doctors list and when the  tokendetails page displays TokenCalled will be true so that backgroud on doctors token will cahnge to green
    this.doctors.filter((x:any)=>x.PatientOpNo == items.PatientOpNo)[0].TokenCalled=true

    //setting false to tokencalled on previous called  items in doctors list
    this.doctors.filter((x:any)=>x.PatientOpNo != items.PatientOpNo)[0].TokenCalled=false
    console.log(this.doctors);
    

    // Clear any existing timeout before setting a new one
    if (this.timeoutId) {
        clearTimeout(this.timeoutId);
    }

    this.timeoutId = setTimeout(() => {
      console.log('timeout');
      
        this.viewType = 'token';
    }, 10000); // Adjust timing as needed
}


  async GetAllTokenDetails(devid:any){
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    await loading.present();
    this.comser.GetTokenDetails(devid).subscribe((data:any)=>{
      loading.dismiss();
      console.log(data);
      
      if(data.length>0)
      {
        // this.EmpId=0
        this.doctors=data
        console.log(this.doctors);
        
        // this.doctors[0].PROFILE_PIC = 'ladynew.jpg'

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
        this.doctors=[]
      }
    },(error:any)=>{
      loading.dismiss()
    })
  }

  async getsettings(){
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    await loading.present();
    this.comser.GetSettings().subscribe((data:any)=>{
      loading.dismiss();
      console.log(data);
      
      if(data.length>0)
      {


        let da = data.filter((x:any)=>x.KEY == "ENQ_NO")[0].VALUE
        console.log(da);
        this.SelectedEnquiry=da
        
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
        this.SelectedEnquiry=''
      }
    },(error:any)=>{
      loading.dismiss()
    })
  }

  // GetAllAds(){

  //  this.CheckFileType(this.Ads)
  //   // this.CheckFileType()
  // }
  async getadsbydeviceid(dev:any){
    // debugger
    const loading = await this.loader.create({
      cssClass: 'custom-loading',
      message: 'Loading...',
      spinner: 'dots',
    });
    // await loading.present();
    this.comser.GetAdsAsync(dev).subscribe(async (data:any)=>{
      // loading.dismiss();
      console.log(data);
      // return
      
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
       
        let Ads = data.Data.filter((x:any)=>x.AdType!='Scroll')
           if(Ads.length>0)
          {
            //chceking whether prviously any data assinged to the global array
            //if data is not assigned then it will be the first time and can drectly assign to the global array and calling the fn again after 1 min inoder to check new ad added or not
            //at else case sometimes the ads data might get change as may new ad added or exosting ad deleted so the global array will sync with new outpur
            if(this.Ads.length==0)
            {
              this.Ads = Ads
              console.log(this.Ads);
              this.GetAllAds()
              setTimeout(() => {
                this.getadsbydeviceid(dev);
              }, 60000);

            }
            else
            {
              this.Ads = this.comser.syncArrays(this.Ads,Ads)
              setTimeout(() => {
                this.getadsbydeviceid(dev);
              }, 60000);
            }


       

          }
          //if feched data does not have value then recalling the fn afeter 10 seconds
          else
          {
          setTimeout(() => {
            this.getadsbydeviceid(dev);
          }, 10000);
        }
   
      }
      else
      {
        Swal.fire(data.Message,'','error')
        // this.doctors=[]
      }
    },(error:any)=>{
      // loading.dismiss()
    })
  }

  Ads: any[] = [];
  currentAdIndex = 0;
  adInterval: any;
    Videotype:'normal' | 'youtube' = 'normal'   //'normal','youtube'
  
  GetAllAds() {
    this.playNextAd();
  }
  
  playNextAd() {
    if (this.currentAdIndex >= this.Ads.length) {
      this.currentAdIndex = 0; // Restart after last ad
    }
  
    const currentAd = this.Ads[this.currentAdIndex];
    if (currentAd) {
      this.loadAd(currentAd);
    }
  }
  
loadAd(ad: any) {
    console.log(ad);
    
    const adType = ad.AdType?.toLowerCase();
    const adUrl = ad.Url;
    const PlayTime = Number(ad.AdPlayTime ?? 0);
  
    if (!adType || !adUrl) {
      console.error('Invalid ad data');
      return;
    }
  
    console.log(adType);
    
    this.getPhoto(adUrl, adType,PlayTime );
  }
  
  async getPhoto(name: string, type: 'image' | 'video' | 'url',PlayTme:number) {

    console.log(name);
    //if the add type is url then it is  yourube link
    if(type=='url')
    {
      
     let AdPlayTme = PlayTme==null || PlayTme==0?300000:(PlayTme*1000)
      this.AdImage=null
      this.AdVideo=true
      this.Videotype='youtube'
        // const rawUrl = 'https://www.youtube.com/live/tgBTspqA5nY?si=AzQyqszsjsq_RRsF';
      const videoId = this.getYouTubeId(name);

      if (videoId) {
        this.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          `https://www.youtube.com/embed/${videoId}?autoplay=1`
        );
      }
      
      clearTimeout(this.adInterval);

       this.adInterval = setTimeout(() => {
          this.currentAdIndex++;
          this.playNextAd();
        }, AdPlayTme);
      
      // this.sanitizedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(name);
      
    }
    else
    {
      
     let AdPlayTme = PlayTme==null || PlayTme==0?10000:(PlayTme*1000)
       this.comser.GetPhotoOrVideoforAds(name).subscribe((response: any) => {
      console.log(response);
      
      const objectURL = URL.createObjectURL(response);
      console.log(objectURL,type);
      
      clearTimeout(this.adInterval); // Clear any previous timers
  
      if (type === 'image') {
        this.AdImage = objectURL;
        this.AdVideo = null;

        console.log(this.AdImage);
  
        // Image: wait for 30 seconds, then next
        this.adInterval = setTimeout(() => {
          this.currentAdIndex++;
          this.playNextAd();
        }, AdPlayTme);
  
      } 
      else if (type === 'video') {
        this.AdVideo = objectURL;
        this.AdImage = null;
        this.Videotype='normal'
  
        // For video, wait for (ended) event (handled separately)
      }
    }, error => {
      console.error("Error fetching ad", error);
    });
    }
   
  }
  
  // This will be triggered when video ends
  onVideoEnded() {
    clearTimeout(this.adInterval); // Safe clear
    this.currentAdIndex++;
    this.playNextAd();
  }
  




    // GetUpdatedDoctors() {
  //   // Subscribe to the updatedDoctors observable to get real-time updates
  //   this.webSocketService.updatedDoctors$.subscribe(
  //     (data) => {
  //       if (data) {
  //         console.log('Updated doctors:', data);
  //         this.doctors = data; // Update the component variable with the received data
  //       }
  //     },
  //     (error) => {
  //       console.error('Error receiving WebSocket data:', error);
  //     }
  //   );
  // }
  

  // justlck(){
    
  //   this.speakText('next token number w-5 room number 12')
  // }


  // speakText(text: string): void {
  //   const speech = new SpeechSynthesisUtterance();
  //   speech.text = text;
  //   speech.lang = 'en-US'; // Set the language
  //   speech.rate = 1; // Adjust the speed
  //   speech.pitch = 1; // Adjust the pitch
  //   speech.volume = 1; // Set volume
  
  //   window.speechSynthesis.speak(speech);
  // }
  // connectWebSocket(deviceId: string) {
  
  //   this.socket.onopen = () => {
  //     console.log("WebSocket Connected!");
  //     this.socket.send(JSON.stringify({ deviceId: deviceId }));
  //   };
  
  //   this.socket.onmessage = (event) => {
  //     console.log("Received from WebSocket:", event.data);
  //     this.updateTokens(JSON.parse(event.data));
  //   };
  
  //   this.socket.onclose = () => {
  //     console.log("WebSocket Disconnected! Reconnecting...");
  //     setTimeout(() => this.connectWebSocket(deviceId), 5000);
  //   };
  
  //   this.socket.onerror = (error) => {
  //     console.error("WebSocket Error", error);
  //     this.socket.close();
  //   };
  // }
  
  
  // updateTokens(newTokens: any) {
  //   this.doctors = newTokens;
  //   console.log('Tokens updated:', this.doctors);
  
  // }
}
