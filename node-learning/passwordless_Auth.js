const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');

const app = express();
app.use(bodyParser.json());

const users = {};// In-memory storage for demo purposes

//Endpoint to request access and sen verification code via email
app.post('/request-access',(req,res) =>{
    const { email } = req.body;
    
//Generare a 6-digit verification code
const code = math.floor(100000 + math.random() * 900000).toString();

//Store the code in memory(users object)
user[email] = code;

//simulated email sending (for demonistratiom)
console.log(`Sending code ${code} to ${email}`);
res.send(`codes sent to ${email}`);
});

//Endpoint to verify the receved code
app.post('/verify-code', (req,res) => {
    const { email, code } = req.body;

    //compare the received code with the stored code
    if(users[email] === code){
        res.send('Access granted');
    }else {
        res.send('Invalid code');
    }
});

// Start the Express server
app.listen(3000, () => console.log('Server running on port 3000'));