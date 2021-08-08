var express = require("express");
var app = express();
app.use(function(req,res){
    res.status(404).render('404.html');
});
app.listen(8080);
