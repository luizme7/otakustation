const folderToReadPath = "./"; 
const fs = require('fs'); 
 
fs.readdirSync(folderToRead).forEach(file => { 
  console.log(file); 
}); 