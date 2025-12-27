const express=require("express")
const fs=require("fs")
router=express.Router()

router.get("/",(req,res)=>{
    fs.readFile('./public/login.html', 'utf-8', (err, data) => {
        if (err){
            console.log(err)
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })
   
})

router.get("/home",(req,res)=>{
    fs.readFile('./public/dashhome.html', 'utf-8', (err, data) => {
        if (err){
            console.log(err)
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })
   
})

router.get("/employedash",(req,res)=>{
    fs.readFile('./public/index.html', 'utf-8', (err, data) => {
        if (err){
            console.log(err)
           
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })
    
})

router.get("/depardash",(req,res)=>{
    fs.readFile('./public/departements.html','utf-8', (err, data) => {
        if (err){
            console.log(err)
           
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })

})
router.get("/Absdash",(req,res)=>{
    fs.readFile('./public/absence.html','utf-8', (err, data) => {
        if (err){
            console.log(err)
           
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })

})
router.get("/Congedash",(req,res)=>{
    fs.readFile('./public/conge.html','utf-8', (err, data) => {
        if (err){
            console.log(err)
           
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })

})
router.get("/Equipdash",(req,res)=>{
    fs.readFile('./public/equipement.html','utf-8', (err, data) => {
        if (err){
            console.log(err)
           
        }
        else{
            res.writeHead(200,{"content-type":"text/html"})
            res.write(data)
            res.end()
        }
    })

})

module.exports=router