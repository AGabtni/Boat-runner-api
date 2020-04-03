var dbFunctions = require('./dbFunctions')
var express = require('express'); //import express 
var bodyParser = require('body-parser');


var app = express();
app.use(bodyParser.json());
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", '*');
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS"); // update to match the domain you will make the request from
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});



//start server on port: 8080
var server = app.listen(8080, function () {

  var host = server.address().address;
  var port = server.address().port;

  console.log("server listening at http://%s:%s", host, port);
});



//Fetch instances
app.get('/', function (req, res) {

	
    
    dbFunctions.getAll(res);
        //Attach an asynchronous callback to read the data
    
});

//Create new instance
app.put('/', function (req, res) {

    dbFunctions.put(req,res);
});

//Update existing instance
app.post('/', function (req, res) {

	dbFunctions.update(req,res)
});

//to handle HTTP delete request

app.delete('/', function (req, res) {
  console.log("HTTP DELETE Request");
  res.send("HTTP DELETE Request");
});
