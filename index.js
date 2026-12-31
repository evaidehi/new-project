// ->skipMiddlewareFunction(validate the request, modify the request) ->server -> response

//middleware is a nothing but a function
 const express=require("express")
 const app=express()
 function logger(req,res,next){
    console.log("middleware hit");
    next();
 }
// app.use(logger);
// app.use(express.json());//factory middleware
 app.get("/",logger,(req,res)=>{
    res.send("hi1")
 })

  app.get("/hi1",(req,res)=>{
    res.send("hi1")
 })

  app.get("/hi2",(req,res)=>{
    res.send("hi2")
 })
  app.get("/hi3",(req,res)=>{
    res.send("hi3")
 })


 app.listen(4010);