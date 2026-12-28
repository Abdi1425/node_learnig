let prompt = require("prompt-sync")();

let user = ("Enter a Github username: ");
const getGithubUser = require("./github.js");
const saveUserReport = require("./file");
async function main() {
    try{
         const username = user;
        console.log("Getting Github user...");
        const user = await getGithubUser(username);
        console.log("User found:", user.login);
        await saveUserReport(user);
    } catch (error) {
        console.error("Error occurred:", error);
    }
    
}
main();