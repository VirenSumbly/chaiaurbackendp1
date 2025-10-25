require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req,res)=>{
    res.send("hello world")
})

app.get('/twitter', (req,res)=> {
    res.send("virendotcom")
})

app.get('/login', (req,res)=>{
    res.send('<h1>please login at chai aur code')
})


app.listen(process.env.port,()=>{
    console.log(`Example listening on port ${port}`)
})