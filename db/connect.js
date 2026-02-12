const mongoose = require('mongoose')


async function connectDB(){
try{
mongoose.connect('mongodb://localhost:27017/store')
console.log('DB connected sucessfully')
}catch(ex){
    console.log(ex.message)
}
}

module.exports=connectDB