const fs = require("fs");
let readFilePromise = new Promise((resolve, reject) => {
    fs.readFile("myText.txt", 'utf-8',(error,data)=>{
        if(error){
            reject("Task failed! Reason: " + error.message);
            } else {
                resolve("Task suceeded! File says:"+ data);
            }
        });
    });

readFilePromise.then((successMessage) => {
    console.log(successMessage);
})
.catch((errorMessage) => {
    console.log(errorMessage);
});