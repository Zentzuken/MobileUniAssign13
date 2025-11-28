async function sendData(){
 const res=await fetch("http://YOUR_IP:3000/api/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pwa:true,time:Date.now()})});
 console.log(await res.json());
}
if("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");