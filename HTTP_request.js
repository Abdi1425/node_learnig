/*let options = {
    host:"w1.weather.gov",
    path:"xml/current_obs/KSFO.xml"
};

http.request(otions, function(response){
    let buffer="";
    let result="";
    response.on("data", function(chunk){
        buffer+=chunk;
    
    });
    response.on("end", function(err){
        console.log(buffer);
    });
}).end();*/
let message = function(){
    console.log("Hello");
}
setTimeout(message, 2000); 
//message("Alice");
