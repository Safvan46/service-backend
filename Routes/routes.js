const express=require('express')
const UserController=require('../Controllers/UserController')
const ServiceController=require('../Controllers/ServiceController')



const router=express.Router()
const jwtmiddle=require('../Middlewares/jwtMiddleware')


router.post('/login',UserController.userLogin)
router.post('/reg',UserController.userRegister)
router.get('/alluser',UserController.allUser)


router.get('/getall',ServiceController.getServices)
router.post('/add',jwtmiddle,ServiceController.addService)
router.put('/update/:id',jwtmiddle,ServiceController.updateService)
router.delete('/delete/:id',jwtmiddle,ServiceController.deleteService)

module.exports=router;