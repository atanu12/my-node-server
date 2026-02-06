const express = require("express");

const app = express();

const PORT = 8080;

app.get("/", (req, res)=>{
    res.status(200);
    res.send(`Hello I'm Runing`)
})

app.listen(PORT,()=>{
    console.log(`App is listening at the PORT of ${PORT}`);
    
})