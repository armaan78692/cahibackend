require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/',(req, res)=>{
    res.send("Hello world")
})

app.get('/happy',(req, res) =>{
    res.send("I am happy Khan")
})

app.listen(process.env.PORT,()=>{
    console.log(`Example app listining on port ${port}`)
})