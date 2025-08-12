const users =require('../Models/userModel')

const jwt=require('jsonwebtoken')

exports.userLogin = async(req, res) => {
    try{
    const{email,passwordHash}=req.body
    const existing = await users.findOne({email,passwordHash})
    if(existing){
        const token = jwt.sign({userId:existing._id},process.env.SECRETKEY)
        res.status(200).json({token,user:existing.username})

    }
    else{
        res.status(406).json("Invalid email or password")
    }
    }catch(e){
        res.status(400).json(e)
    }
    
}
exports.userRegister = async (req, res) => {
    try {
        const { username, passwordHash, email } = req.body
        const existing = await users.findOne({ email })
        console.log(existing)
        if (existing) {
            res.status(406).json("User Already Exists!!")
        }
        else {
            const newUser = new users({ email, username, passwordHash})
            await newUser.save()
            res.status(201).json("user signup Completed!!")
        }
    }
    catch(e){
        console.log(e)
        res.json(e).status(404)
    }
   
}


exports.allUser=async(req,res)=>{
    try{
        const allUser=await users.find();
        res.status(200).json(allUser)
    }
    catch(e){
        console.log(e)
        res.status(400).json(err)
    }
}