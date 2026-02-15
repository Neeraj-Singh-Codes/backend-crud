const app = require('./src/index')
const connectDB = require('./db/connect')
const PORT = 3000


try{
connectDB().then(
app.listen(PORT, ()=>{
    console.log(`Server Started at ${PORT}`)
}))}
catch(ex){
    console.log(ex.message)
}

