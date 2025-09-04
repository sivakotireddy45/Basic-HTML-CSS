const fs = require('fs');

fs.writeFile('./topics.txt', "Update thorough Progam", (err, data) => {
    if (err) {
        console.log("File Not Found");
    } else {
        console.log("Write Success");
    }
});
