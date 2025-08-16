import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AppConfig } from 'src/class/AppConfig';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {

  appconfig = new AppConfig();
  private socket: WebSocket | null = null;
  private doctorsSubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);

  // Observable that components can subscribe to for real-time updates
  updatedDoctors$ = this.doctorsSubject.asObservable();

  constructor() {}

  // Initialize WebSocket connection and listen for messages
  connect(deviceId: string) {
    console.log('Connecting to WebSocket:', `${this.appconfig.websocket}?deviceId=${deviceId}`);
    // console.log();
    let socket  = this.appconfig.websocket+'/Radiology'+'?deviceId='+deviceId
    console.log(socket);
    
    
    this.socket = new WebSocket(socket);

    this.socket.onopen = () => {
      console.log('WebSocket connection established');
      const message = { deviceId: deviceId };  // Example message
      this.sendMessage(message);  // Send message to the server after connection is established
    };
    // this.socket.onmessage = (event) => {
    //   console.log('Received updated data from WebSocket:', event.data);
    //   try {
    //     const updatedData = JSON.parse(event.data);
    //     this.updateDoctors(updatedData);  // Update UI
    //   } catch (e) {
    //     console.error('Error parsing message:', e);
    //   }
    // };

   
    

    this.socket.onmessage = (event) => {
      console.log('Received data from WebSocket:', event.data);
      try {

        this.updateDoctors(JSON.parse(event.data));
      } catch (e) {
        console.error('Error parsing message:', e);
      }
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    this.socket.onclose = () => {
      console.log('WebSocket connection closed, attempting to reconnect...');
      setTimeout(() => {
        this.connect(deviceId);
      }, 5000); // Reconnect after 5 seconds
    };
  }

  // Update the doctors data stream
  private updateDoctors(newDoctors: any) {
    console.log(newDoctors);
    
    if (newDoctors.length > 0) {
      // this.tokenList = tokens;  // Update only if there is new data
      this.doctorsSubject.next(newDoctors);
    }
 
  }

  // Send message to WebSocket server
  sendMessage(message: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(message));
    }
  }

  // Close WebSocket connection (to be called when the component is destroyed or the connection is no longer needed)
  closeConnection() {
    if (this.socket) {
      this.socket.close();
    }
  }

  // Lifecycle method to clean up the WebSocket connection when the component is destroyed
  ngOnDestroy() {
    this.closeConnection();
  }
}
