var express = require('express'),
    app = express.createServer();
app.use(function(req, res, next){
    res.status(404).render('404_error_template', {title: "Sorry, page not found"});
});
app.listen(3000, '127.0.0.1');
