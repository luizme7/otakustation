const folderToReadPath = process.argv.slice(2)[0]; 
const fs = require('fs'); 
 
fs.readdirSync(folderToRead).forEach(file => { 
  console.log(file); 
}); 