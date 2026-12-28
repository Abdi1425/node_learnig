//create a promise method. The promise wil get resolved when timer times out after 6 seconds.
let myPromise = new Promise((resolve, reject) =>{
    setTimeout(() => {
        resolve("Promise resolved")

},6000)}  )
// console log before calling the promise
console.log("Before calling the promise");
//call the promise and wait for it to be resolved and then print a message.
myPromise.then((successMessage) => {
    console.log("From callback: " + successMessage)
});
console.log("After calling the promise");