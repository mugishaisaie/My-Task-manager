const express = require('express');
const cors = require('cors')


const app = express();
const PORT = process.env.PORT || 3000;


require('dotenv').config();
// middleware

app.use(cors())

// parses json body content
app.use(express.json()); 


// Temporary in-memory "database"
let tasks = [
  { id: 1, name: "Learn Node.js", completed: false },
  { id: 2, name: "Build a Task Manager", completed: false },
];

app.get('/api/tasks',(req,res)=>{
    res.status(200).json(tasks)

})

app.post('/api/tasks',(req,res)=>{
    const newTask = req.body;
    tasks.push(newTask);
    res.status(201).json(newTask);
})

app.get('/api/tasks/:id',(req,res)=>{
    const taskId = parseInt(req.params.id);

    const task = tasks.find((task)=>task.id === taskId);
    if(!taskId){
        return res.status(404).json({message:`Task with ${taskId} is not found`})
    }

    res.status(200).json(task);
})

app.delete('/api/tasks/:id',(req,res)=>{
    const taskId = parseInt(req.params.id);

    const task = tasks.filter((task)=>task.id !== taskId);
     if(!taskId){
        return res.status(404).json({message:`Task with ${taskId} is not found`})
    }
    res.status(200).json({message:`Task with ${taskId} is deleted successfully`});
})


// Start the server
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})