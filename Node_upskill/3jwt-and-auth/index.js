const express = require("express");
const app = express();

app.use(express.json());

const axios = require("axios");
const notes = [];

app.post("/notes", function(req,res){
    const note = req.body.note;

    notes.push(note);

    res.json({
        message: "Done!"
    });

});

app.get("/notes", function(req,res){
    res.json({
        notes
    });
});

app.get("/", function(req, res){
    res.sendFile("/Users/Revanth/Desktop/mern-learn/learn-mern/Node_upskill/3jwt-and-auth/frontend/index.html");
})

app.listen(3000);