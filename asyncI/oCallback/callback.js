const axios = require("axios");
let url = "github.com/abdi-yerowe-harbi"; // <-- Added https://
axios.get(url).then(function(res){
    console.log(res);

}).catch(function(err){
    console.log(err);
});