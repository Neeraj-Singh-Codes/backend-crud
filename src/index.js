const express = require('express')
const connectDB=require('../db/connect')
const User = require('../db/schema')
const app = express()

app.use(express.json())

connectDB()
app.get('/user', async (req,res)=>{
    const result = await User.find()
    res.status(200).json(result)
})

app.get('/user/:id', async (req,res)=>{
    const result = await User.findById(req.params.id)
    res.status(200).json(result)
})

app.post('/user', (req, res)=>{
    
})


module.exports=app