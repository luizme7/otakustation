const fs = require('fs')

// directory path
const dir = './watch/'

// list all files in the directory
try {
  const files = fs.readdirSync(dir)

  // files object contains all files names
  // log them on console
  files.forEach(file => {
    console.log(file)
  })
} catch (err) {
  console.log(err)
}