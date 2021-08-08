const express = require("express");
const app = express();
 
app.get('/', (req, res) => {
    res.json('Ola mundo 1');
})
 
app.get('/rota2', (req, res) => {
    res.json('Ola mundo 2');
})
 
app.get('/rota3', (req, res) => {
    res.json('Ola mundo 3');
})
 
app.listen(3000, () => {
  console.log("Funcionando");
});
