const mongoose=require('mongoose')


const serviceSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
       
    },
    price:{
        type:Number,
        required:true
    },
    createdBy:{
        type:String,
        required:true
    }
})

const services=mongoose.model('services',serviceSchema)

module.exports=services