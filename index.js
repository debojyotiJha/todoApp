
const express = require('express');
const app = express();

// app.listen(3000,() =>{
//     console.log("server is up at port number 3000");
// })

//loading the config files from env

require("dotenv").config();
const PORT = process.env.PORT || 4000;

//middleware to parse JSON request body
app.use(express.json());

//importing the routes for the todo api
const todoRoutes = require("./routes/todos");
//mount the todo API s for better versioning
app.use("/api/v1", todoRoutes);

//starting the server
app.listen(PORT,() =>{
    console.log(`Server started at port number ${PORT}`);
})

//db connection
const dbConnect = require("./config/database");
dbConnect();

//default route
app.get("/",(req,res) =>{
    res.send(`<h1>The homepage for the default route</h1>`);
})