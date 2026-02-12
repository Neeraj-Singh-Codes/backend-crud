const app = require('./src/index')

// try{
// require('/dotenv').config()
// }
// catch(ex){
//     console.log(ex)
// }
const PORT = 3000
app.listen(PORT, ()=>{
    console.log(`Server Started at ${PORT}`)
})

