const fs = require("fs");

fs.writeFile("test.txt", "Hello", (error) => {

    if (error) {
        console.log("Error writing file", error);
    } else {
        console.log("File saved successfully");
    }

});