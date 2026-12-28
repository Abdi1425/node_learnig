const axios = require('axios');
let url = "https://www.linkedin.com/in/abdi-yerowe-harbi"; // <-- Added https://

async function asyncCall(){
    console.log('calling');
    let result = await axios.get(url);
    console.log(result);
    console.log('done');
    let a = 10;
    let b = 20;
    let c = a + b;
    console.log(c);
}

asyncCall(); // <-- Added function call