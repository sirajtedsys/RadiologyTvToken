export class AppConfig{
    url:string=''  //dev/
    websocket:string=''
       

    extractProtocol(url: string): string | null {
        const match = url.match(/^(https?):\/\//);
        return match ? match[1] : null;
    }


    extractIPWithPort(url: string): string | null {
        const match = url.match(/((?:\d{1,3}\.){3}\d{1,3}|\blocalhost\b|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(:\d+)?/);
        return match ? match[0] : null;
    }
    
    


    findhttporhttpsForWebSocket(storedUrl:any){
        if(this.extractProtocol(storedUrl)=='https')
        {
            return 'wss'
        }
        else
        {
            return 'ws'
        }

    }
  
    constructor() {
        const storedUrl = localStorage.getItem('url'); // Retrieve from localStorage
        let urlnew = storedUrl
        console.log(storedUrl);
        
        // this.url = storedUrl+'/api' ; // Default URL if not found
        this.url = storedUrl+'/api.local/api' ; // Default URL if not found

        if(urlnew!=null)
        {

        this.websocket = this.findhttporhttpsForWebSocket(this.url)+'://'+this.extractIPWithPort(urlnew) +'/api.local/'
        // this.websocket = this.findhttporhttpsForWebSocket(this.url)+'://'+this.extractIPWithPort(urlnew) 
// 
        }
        console.log(this.websocket);
        

    }
}


 
