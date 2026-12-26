const express = require('express');
const app = express();
const port = 3000;

let server = app.listen(port, function() {
  console.log(`Listening on URL http://localhost:${port}`);
});
