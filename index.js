const express = require('express');
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");
app.use(bodyParser.json({ limit: "50mb" }));
//Import the mongoose module
var mongoose = require('mongoose');

//Set up default mongoose connection
var mongoDB = 'mongodb://localhost:27017/sohail_db';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connection to DB successful'));

//Get the default connection
var db = mongoose.connection;

//Bind connection to error event (to get notification of connection errors)
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

const Students = require("./jwt-project/middleware/students")
const Attandence = require("./module/attandence")

app.use(cors({
    'allowedHeaders': ['Authorization', 'Content-Type', 'enctype', 'Accept'],
    'origin': '*',
    'methods': 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    'preflightContinue': false
}));

// here ...students ...table;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;

// puts Students;;;;;;;;;;;;;;;/
app.post('/studentsPut', async (req, res, next) => {
    var std = new Students({
        rollno: req.body.rollno,
        name: req.body.name,
        fathername: req.body.fathername,
        class: req.body.class,
        group: req.body.group,
        address: req.body.address,
    })

    result = await std.save();
    res.send(result);
    
})
// get all Students;;;;;;;;;;;;;;;;;;
app.get("/allStudentsGet", async(req, res) => {
    var std = await Students.find();

    res.send(std);
})
// delete Students;;;;;;;;;;;;;;;
app.delete("/StudentDelete", async(req, res) => {
    var std = await Students.deleteOne({_id:req.query.id});
if(std){

    res.send(std);
    console.log("succfully deleted");
   
}else{
    console.log("not deleted")
}
})
// update Students;;;;;;;;;;;;
app.post('/studentsUpdate', async (req, res, next) => {
    var std = await Students.findOne({_id:req.query.id})
    if(std){
        std.rollno = req.body.rollno;
        std.name = req.body.name;
        std.fathername= req.body.fathername;
        std.class = req.body.class;
        std.group= req.body.group;
        std.address= req.body.address;
        await std.save();
        res.send(std);
    }else{
        res.send("Not found");
    }
    
})
//  studants Attandence;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
app.post('/AttandencePut', async (req, res, next) => {
    var std = new Attandence({
        date: req.body.date,
        student: req.body.studentId,
       
    })

    result = await std.save();
    res.send(result);
    
})
// attandence get ;;;;;;;;;;;;;;;;;;;;;;;;

app.get("/allAttandeceGet", async(req, res) => {
    var std = await Attandence.find().populate('student')

    res.send(std);
})
// attandence delete;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
app.delete("/attandenceDelete" , async (req, res, next) => {
    var std = await Attandence.deleteOne({_id:req.query.id});
if(std){

    res.send(std);
    console.log("succfully deleted");
   
}else{
    console.log("not deleted");
}
})
// update Attandence;;;;;;;;;;;;
app.post('/AttandeceUpdate', async (req, res, next) => {
    var std = await Students.findOne({_id:req.query.id})
    if(std){
        std.date = req.body.date;
        std.student = req.body.studentId;
        await std.save();
        res.send(std);
    }else{
        res.send("Not found");
    }
    
})

app.listen(4000, ()=>console.log('students tables work properly'));