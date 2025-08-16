import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, retry, throwError } from 'rxjs';
// import { AppConfig } from 'src/Class/AppConfig';
import { AuthService } from './auth.service';
import { LoadingController } from '@ionic/angular';
import { DatePipe } from '@angular/common';
import { AppConfig } from 'src/class/AppConfig';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  appconfig =new AppConfig()
  decryptiondata:any

  

  constructor(private http:HttpClient,private authser:AuthService,private loadingCtrl:LoadingController,
    private datePipe:DatePipe,private router:Router) { }
  isLoading:boolean=false
  async presentLoading() {
    this.isLoading = true;
    const loading = await this.loadingCtrl.create({
      cssClass: 'custom-loading', // Optional: Apply custom CSS class for styling
      message: 'Loading...', // Optional: Custom message
      spinner: 'dots', // Optional: Choose a spinner
      // duration: 2000 // Optional: Set a duration after which the loader will automatically dismiss
    });
    await loading.present();

    // Uncomment below line to auto-hide the loader after 2 seconds (duration)
    // setTimeout(() => loading.dismiss(), 2000);
  }

  


  CheckForUnAuthorised(error:any){
    if(error.status==401)
    {
      // window.location.reload()
      this.authser.LogOutMethod()
      this.router.navigate(['login'])
    }

  }

  CheckFor404(error:any){
    if(error.status==404)
    {
      // window.location.reload()
      Swal.fire("Oops! The requested resource was not found.",'','error')
      // this.authser.LogOutMethod()
      // this.router.navigate(['login'])
    }

  }

  CheckForSt0(error:any){
    if(error.status==0)
    {
      // window.location.reload()
      Swal.fire("Request failed! The server may be down or unavailable",'','error')
      // this.authser.LogOutMethod()
      // this.router.navigate(['login'])
    }

  }
     syncArrays(a: any[], b: any[]): any[] {
  const stringify = (obj: any) => JSON.stringify(obj);

  // Step 1: Add new objects from b that aren't in a
  const newItems = b.filter(bItem => !a.some(aItem => stringify(aItem) === stringify(bItem)));

  // Step 2: Remove objects from a that aren't in b
  const updated = a.filter(aItem => b.some(bItem => stringify(aItem) === stringify(bItem)));

  // Step 3: Return combined result
  return [...updated, ...newItems];
}

  //  "Request failed! The server may be down or unavailable."

  async dismissLoading() {
    this.isLoading = false;
    await this.loadingCtrl.dismiss();
  }

  formatDate(date: string): string {
    const transformedDate = this.datePipe.transform(date, 'yyyy-MM-dd');
    return transformedDate ? transformedDate : ''; // Handle null case
  }

  //mob view sibe bar
  private mobsidebarStateSubject = new BehaviorSubject<boolean>(false); // false = collapsed, true = expanded
  mobsidebarState$ = this.mobsidebarStateSubject.asObservable();

  togglemobSidebar() {
    this.mobsidebarStateSubject.next(!this.mobsidebarStateSubject.value);
  }

  setmobSidebarState(state: boolean) {
    this.mobsidebarStateSubject.next(state);
  }

  //desk vieew sidebar
  private sidebarStateSubject = new BehaviorSubject<boolean>(true); // false = collapsed, true = expanded
  sidebarState$ = this.sidebarStateSubject.asObservable();

  toggleSidebar() {
    this.sidebarStateSubject.next(!this.sidebarStateSubject.value);
  }

  setSidebarState(state: boolean) {
    this.sidebarStateSubject.next(state);
  }


    
GetActiveDisplayLocations() 
{

  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/Common/GetLocations', options)
  .pipe(
      
    catchError((error: any) => {
      // alert(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetActiveDisplayLocations:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetTvTokenHomePageData() 
{

  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/TvToken/GetTvTokenHomePageData', options)
  .pipe(
      
    catchError((error: any) => {
      // alert(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetTvTokenHomePageData:', error);
      return throwError(error); // Rethrow the error
    })
  );
}
GetTokenDetails(deviceId:any) 
{

  // this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/TvToken/GetTokenDetails?deviceId='+deviceId, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
      this.CheckFor404(error)
      this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetTokenDetails:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

UpdateTokenReadVoiceStatusAsync(billHdrId:any,tokenCatId:any) 
{

  // this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/TvToken/UpdateTokenReadVoiceStatusAsync?billHdrId='+billHdrId+'&tokenCatId='+tokenCatId, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
      this.CheckFor404(error)
      this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GeUpdateTokenReadVoiceStatusAsynctTokenDetails:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

// UpdateTokenReadVoiceStatusAsync(string billHdrId, string tokenCatId)

// (string deviceId)

// SaveOrUpdateDevice(string deviceId, string fcmToken, string name, string dispLocationId
SaveOrUpdateDevice(deviceId:any,fcmToken:any,name:any,dispLocationId:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/TvToken/SaveOrUpdateDevice?deviceId='+deviceId+'&fcmToken='+fcmToken+'&name='+name+'&dispLocationId='+dispLocationId, options)
  .pipe(
    
    catchError((error: any) => {
//       this.CheckForUnAuthorised(error)
// this.CheckFor404(error)
// this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertOrUpdateEmrLabTakenAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

  GetDecryptedData(){
    this.decryptiondata= this.authser.DecryptToken()
    }

    calculateAge(dob: string): number {
      const birthDate = new Date(dob);
      // console.log(birthDate);
      
      const today = new Date();
      
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDifference = today.getMonth() - birthDate.getMonth();
  
      if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
          age--;
      }
      // console.log(age);
      
      return age;
    }

    isValidEmail(email: string): boolean {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(email);
    }

    isUrlOrIp(input: string): boolean {
      // Updated regular expression for URLs, including localhost and optional port numbers
      const urlRegex = /^(https?:\/\/)?((localhost|([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63})|(\d{1,3}\.){3}\d{1,3})(:\d+)?(\/.*)?$/;

      // Regular expression for IPv4 addresses
      const ipRegex = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    
      // Check if the input matches either the updated URL regex or the IP regex
      return urlRegex.test(input) || ipRegex.test(input);
    }
    // SaveOrUpdateDevice(string deviceId, string fcmToken, string name, string dispLocationId

  LoginCheck(Username:string,password:string) 
  {
  let cred={
      UserName:Username,
      Password:password

    }
    let headers = new HttpHeaders();
    headers.set("Accept", 'application/json');
    headers.set('Content-Type', 'application/json');
    // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
    let options ={ headers: headers };
    return this.http.post(this.appconfig.url + '/Common/CheckLogin',cred, options)
    .pipe(
        
      catchError((error: any) => {
        // alert(error)
        // Handle the error here or rethrow it as needed
        console.error('Error in LoginCheck:', error);
        return throwError(error); // Rethrow the error
      })
    );
}


GetAdsAsync(devid: any) {
  this.GetDecryptedData();
  
  let headers = new HttpHeaders()
  
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers }; // Ensure text response handling

  return this.http.get(this.appconfig.url + '/TvToken/GetAdsAsync?deviceId='+devid, options)
    .pipe(
      catchError((error: any) => {
        // this.CheckForUnAuthorised(error)
        // this.CheckFor404(error)
        // this.CheckForSt0(error);
        console.error("Error in GetAdsAsync:", error);
        return throwError(() => error);
      })
    );
}

GetSectionId() 
{

  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/Common/GetSectionId', options)
  .pipe(
      
    catchError((error: any) => {
      // alert(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetSectionId:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetAllBranches() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/Common/GetAllUserBranches', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAllUserBranches:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetSettings() 
{

  // this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  // headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/TvToken/GetSettings', options)
  .pipe(
    
    catchError((error: any) => {
//       this.CheckForUnAuthorised(error)
// this.CheckFor404(error)
// this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetSettings:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetPhotoOrVideoforAds(name: any) {
  let headers = new HttpHeaders();
  headers = headers.set("Accept", "application/json");
  headers = headers.set("Content-Type", "application/json");

  // Ensure responseType is set to 'blob' explicitly
  let options: any = { headers: headers, responseType: 'blob' as 'blob' };

  return this.http.get(this.appconfig.url + "/TvToken/GetPhotoOrVideoforAds?fileName=" + name, options).pipe(
    catchError((error: any) => {
      // this.CheckForUnAuthorised(error);
      // this.CheckFor404(error);
      // this.CheckForSt0(error);
      console.error("Error in GetPhoto:", error);
      return throwError(error);
    })
  );
}
GetPhoto(name: any) {
  let headers = new HttpHeaders();
  headers = headers.set("Accept", "application/json");
  headers = headers.set("Content-Type", "application/json");

  // Ensure responseType is set to 'blob' explicitly
  let options: any = { headers: headers, responseType: 'blob' as 'blob' };

  return this.http.get(this.appconfig.url + "/TvToken/GetPhoto?fileName=" + name, options).pipe(
    catchError((error: any) => {
      // this.CheckForUnAuthorised(error);
      // this.CheckFor404(error);
      // this.CheckForSt0(error);
      console.error("Error in GetPhoto:", error);
      return throwError(error);
    })
  );
}




GetAllLevelID() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetAllLevelID', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAllLevelID:', error);
      return throwError(error); // Rethrow the error
    })
  );
}
// string empId, string sctId, string name = null, string mobile = null, string cprNo = null, 
// string visitType = null, int? groupId = null, 
// DateTime? date = null, string listType = null, string levelId = null, string branchId = null

// GetOpnursePatiListAsync

//used as lab taken patiuent list
GetOpNursePatiLRListAsync(empId:any,sctId:any,name:any,mobile:any,cprNo:any,visitType:any,groupId:any,date:any,  listType:any,levelId:any,branchId:any,
) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetOpNursePatiLRListAsync?empId='+empId+'&sctId='+sctId+'&name='+name+'&mobile='+mobile+'&cprNo='+cprNo+'&visitType='+visitType+'&groupId='+groupId+'&date='+date+'&listType='+listType+'&levelId='+levelId+'&branchId='+branchId, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in CallPurchaseOrderProcedureAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


//used as patient list
GetOpnursePatiListAsync(empId:any,sctId:any,name:any,mobile:any,cprNo:any,visitType:any,groupId:any,date:any,  listType:any,levelId:any,branchId:any,
) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetOpnursePatiListAsync?empId='+empId+'&sctId='+sctId+'&name='+name+'&mobile='+mobile+'&cprNo='+cprNo+'&visitType='+visitType+'&groupId='+groupId+'&date='+date+'&listType='+listType+'&levelId='+levelId+'&branchId='+branchId, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in CallPurchaseOrderProcedureAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


//used as lab taken saved
ExecuteOpNursePatiLrsListAsync(empId:any,sctId:any,name:any,mobile:any,cprNo:any,visitType:any,groupId:any,date:any,  listType:any,levelId:any,branchId:any,
) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/ExecuteOpNursePatiLrsListAsync?empId='+empId+'&sctId='+sctId+'&name='+name+'&mobile='+mobile+'&cprNo='+cprNo+'&visitType='+visitType+'&groupId='+groupId+'&date='+date+'&listType='+listType+'&levelId='+levelId+'&branchId='+branchId, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      // Handle the error here or rethrow it as needed
      console.error('Error in ExecuteOpNursePatiLrsListAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetAllPatientVitals(emrdocid:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetPAtientVitals?Emrdocid='+emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAllPatientVitals:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetPreviousMedication(emrdocid: any) {
  this.GetDecryptedData();
  
  let headers = new HttpHeaders()
    .set("Accept", "application/json")
    .set("Content-Type", "application/json")
    .set("Authorization", "Bearer " + this.decryptiondata);

  let options = { headers: headers, responseType: 'text' as 'json' }; // Ensure text response handling

  return this.http.get(this.appconfig.url + '/OPNurse/GetPreviousMedication?Emrdocid=' + emrdocid, options)
    .pipe(
      catchError((error: any) => {
        this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error);
        console.error("Error in GetPreviousMedication:", error);
        return throwError(() => error);
      })
    );
}


GetEmrDocIdBeforesubmitsAsync(emrdocid:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetEmrDocIdBeforesubmitsAsync?Emrdocid='+emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetEmrDocIdBeforesubmitsAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

// SaveAudiologyAsync(string emrDocId, string hist, string notes, char type)
SaveAudiologyAsync(emrDocId:any,hist:any,notes:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/SaveAudiologyAsync?emrDocId='+emrDocId+'&hist='+hist+'&notes='+notes, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertOrUpdateEmrLabTakenAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetAudiologyByEmrDocIdAndCurrentDateAsync(Emrdocid:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetAudiologyByEmrDocIdAndCurrentDateAsync?Emrdocid='+Emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertVitals:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


InsertVitals(vit:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.post(this.appconfig.url + '/OPNurse/ExecuteSpOnlineVitalStatusUpd?',vit, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertVitals:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

//insert opthology
SaveOphthalmologyDetails(vit:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.post(this.appconfig.url + '/OPNurse/SaveOphthalmologyDetails',vit, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertVitals:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetAppMenuAsync() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/Common/GetAppMenuAsync', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAppMenuAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetUserDet() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetUserDet', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetUserDet:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetActiveLabTakenStatusCountAsync() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetActiveLabTakenStatusCountAsync', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetUserDet:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetAllRoom() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetAllRoom', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAllRoom:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


UpdateVitalsStatusAsync(Emrdocid:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/UpdateVitalsStatusAsync?Emrdocid='+Emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in UpdateVitalsStatusAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetLensPowerDetails(term: any) {
  this.GetDecryptedData();
  
  // Encode the term to handle special characters like "+"
  const encodedTerm = encodeURIComponent(term);

  let headers = new HttpHeaders();
  headers = headers
    .set("Accept", 'application/json')
    .set('Content-Type', 'application/json')
    .set('Authorization', 'Bearer ' + this.decryptiondata);
  
  const options = { headers: headers };

  return this.http.get(this.appconfig.url + '/OPNurse/GetLensPowerDetails?term=' + encodedTerm, options)
    .pipe(
      catchError((error: any) => {
        this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error);
        // Handle the error here or rethrow it as needed
        console.error('Error in GetLensPowerDetails:', error);
        return throwError(error); // Rethrow the error
      })
    );
}


GetAccessDetails(term:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetAccessDetails?term='+term, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetLensPowerDetails:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


// 

// string emrDocId, int eltsId, string notes, char type
InsertOrUpdateEmrLabTakenAsync(emrDocId:any,eltsId:any,notes:any,type:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/InsertOrUpdateEmrLabTakenAsync?emrDocId='+emrDocId+'&eltsId='+eltsId+'&notes='+notes+'&type='+type, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in InsertOrUpdateEmrLabTakenAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

SelectExistingPatientOptholomology(Emrdocid:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/SelectExistingPatientOptholomology?Emrdocid='+Emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in SelectExistingPatientOptholomology:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

GetAllIcds(Emrdocid:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetAllIcds?Emrdocid='+Emrdocid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetAllIcds:', error);
      return throwError(error); // Rethrow the error
    })
  );
}



GetDDevices(Rid:any){
  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetDDevices?Rid='+Rid, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetDDevices:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetOnlineICDSelectionAsync(typ:any,code:any) 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetOnlineICDSelectionAsync?&typ='+typ+'&code='+code, options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetOnlineICDSelectionAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}


GetActiveDoctorsAsync() 
{

  this.GetDecryptedData()
  let headers = new HttpHeaders();
  headers.set("Accept", 'application/json');
  headers.set('Content-Type', 'application/json');
  headers = headers.set('Authorization', 'Bearer ' + this.decryptiondata); 
  let options ={ headers: headers };
  return this.http.get(this.appconfig.url + '/OPNurse/GetActiveDoctorsAsync', options)
  .pipe(
    
    catchError((error: any) => {
      this.CheckForUnAuthorised(error)
this.CheckFor404(error)
this.CheckForSt0(error)
      
      // Handle the error here or rethrow it as needed
      console.error('Error in GetActiveDoctorsAsync:', error);
      return throwError(error); // Rethrow the error
    })
  );
}

}
