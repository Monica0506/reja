console.log("web serverni boshlash")
const express =require('express')
const app = express()
const http = require('http')

//1 kirish kode

app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({extended:true}));


//2 session


//3 views code
app.set("views", "views")
app.set("views engine", "ejs")



//4 routing code

// app.get("/", function(req , res){
//     // res.end("hello world")
//     res.end(`<h1 style="background:red">"hello world by me" </h1>`)
// })
app.get("/hello", function(req , res){
    // res.end("hello world")
    res.end(`<h1 style="background:red">"hello world by me" </h1>`)
})


app.get("/gift", function(req , res){
    // res.end("hello world")
    res.end(`<h1 style="background:red">"sz sovgalar bolimidasz" </h1>`)
})




const server = http.createServer(app);
let PORT=3000
server.listen(PORT, function(){
    console.log(`the server is runnnng successfully on port:  ${3000}`)
})