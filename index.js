// const http =require('http');
import { log } from 'console';
import http from 'http';
 
const s=   http.createServer(
    (req, res) => {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('Hello World\n');
    }
)

s.listen(4000,'127.0.0.1' ,()=>{
   
    console.log("chal gya ooye");
    
});   
