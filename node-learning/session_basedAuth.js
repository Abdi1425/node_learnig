const express =require('express');
const session = require('express-session');
const app = require();

// middleware to set up sesdsion management
app.use(session({
    secret: 'secret-key', //Replace with a strong secrete key
    resave:false, // wheather to save the sesion data if there were  no modification
    saveUnintialized:true;,//whether to save new but not modified session
    cookie: {secure: false}
}));

//post endpoint for handling login
app.post('/login',(req,res)=> {
    const { username, password} = req.body;

    //simulated user authencatiom(replace with actual logic)
    if (username  === 'user' && password === 'password') {
        req.session.user = username;//store information in session
        res.send('Logged in successfully');
    }else {
        res.send('Invalid credential');
    }
});

//GET rndpoint for accessing dashboard
app.get('/dashboard', (req, res) =>{
    if(req.session.user) {
        res.send('Welcome ${req.session.user}');
    }else {
        res.send('Please log in first')
    }
});

// Start the server on port 3000
app.listen(3000, () => console.log('Server running on port 3000'));