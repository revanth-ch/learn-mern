const express = require('express');
const app = express()
app.use(express.json);
const fs = require('fs');


let todos = [];

//route for update of todo items
app.post('/', function(req,res){
    //every todo need a id 
    //extract the id from body
    const title = req.body.title;
    const id = req.body.id;

    fs.readFile('data.json', 'utf8', (err, data) => {
        if(err){
            console.log("nothing is there");
        }
        else{
            const todos = JSON.parse(data);
            todos.push({title, id});
            fs.writeFile('data.json', JSON.stringify(todos), (err) =>{
                if(err){
                    console.log("Failed to update todo");
                    return;
                }
                console.log("to has been updated sucessfully");
            })
            res.json({
                todos
            })
        }
    })    
})

// //route to delete todo forever
// app.delete('/', (req, res) => {
//     //based on the todo id remove the todo forever
//     todo.splice()
// })

//route to fetch the page
app.get('/', (req, res) => {
    fs.readFile('data.json', 'utf8', (err, data) => {
        if(err){
            console.log("nothing is there");
        }
        else{
            const todos = JSON.parse(data);
            res.json({
                todos
            })
        }
    })
})

app.listen(3000);