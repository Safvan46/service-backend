require('dotenv').config();

const express = require('express')
const cors = require('cors')
const router = require('./Routes/routes')
require('./Connect/dbConnect')



const server = express();


server.use(cors());
server.use(express.json());
server.use(router)

const PORT = process.env.PORT || 5000 ;

server.listen(process.env.PORT, () => {
    console.log("Server Running At:", PORT)
})

