const mongoose=require('mongoose')

mongoose.connect(process.env.DBCONNECT).then((res)=>{
    console.log("server connected with MongoDB-Atlas")
}).catch(err =>{
    console.log(err)
})