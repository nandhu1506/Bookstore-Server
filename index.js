//import express,cors,dotenv into   index.js file
// Loads .env file contents into process.env by default

require('dotenv').config()
const express =  require('express')
const cors = require('cors')
const router = require('./routes/router')


// create express server using express
const bookStoreServer = express()

// enable cors in srever
bookStoreServer.use(cors())

// Use json parser in serverapp
bookStoreServer.use(express.json())

// Use Router in server
bookStoreServer.use(router)

// create port for server app to view in web
const PORT = 3000

// Server start to listen port for client request
bookStoreServer.listen(PORT,()=>{
    console.log("BookStore Server Started.. And waiting for Client Request") ;
})

bookStoreServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>BookStore Server Started.. And waiting for Client Request !!!!</h1>`)
})