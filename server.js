console.log("web serverni boshlash")

const express =require('express')
const app = express()
const http = require('http') //core package
const { Script } = require('vm') //destructure / to use js in other muhit
// const vm = require('vm');

// const Script = vm.Script;

// const { Script } = require('vm');

// const script = new Script('5 + 10');

// console.log(script.runInThisContext())

const fs =require("fs")
let user;
fs.readFile("database/user.json", "utf8" , (err, data)=>{
    if(err){console.log("ERROR:", err)

    }else{
        user= JSON.parse(data)
    }
})

//1 kirish kode

app.use(express.static('public')) // middleWare design pattern => public  folderni tashqi muhitga ochib berish uchun hizmat qiladi
app.use(express.json()) // middleWare design pattern RESTAPI uchhun hizmat qiladi
app.use(express.urlencoded({extended:true})); // middleWare design pattern  HTML <form> orqali yuborilgan ma'lumotlarni req.body ichida olish uchun kerak.


//2 session (Authentication) login qilish uchun kerak boladi


//3 views code bu bizning frontenddimiz qayerda ekanini korsatib undan foydalanishga yordam beradi. 
app.set("views", "views")
app.set("view engine", "ejs")



//4 routing code

// app.get("/", function(req , res){
//     // res.end("hello world")
//     res.end(`<h1 style="background:red">"hello world by me" </h1>`)
// })
app.get("/hello", function(req , res){
    // res.end("hello world")
    res.end(`<h1 style="background:red">"hello world by me" </h1>`)
})


app.get("/gift", function(req , res){  //mana shu kodni ishga tushir.
    // res.end("hello world")
    res.end(`<h1 style="background:red">"sz sovgalar bolimidasz" </h1>`)
})


app.get("/author", function(req , res){

    res.render("author",  { user:user})  // ejs ni html qiladi
})

app.get('/', function(req,res) {res.render("rejalar")})
app.post('/create-item', (req,res)=>{})

const server = http.createServer(app);
let PORT=3000
server.listen(PORT, function(){
    console.log(`the server is runnnng successfully on port:  ${3000}, http://localhost:3000`)
})





//========================================
//package json bu loyihaninig yuragi 
// bu  3ga bolinadi
// 1 loyiha haqida malumotlar
// 2 starting  Script
// 3 ishlatilgan packagelar



//devdependencies neccessary during develop
// deependencies will be needed in production and develeop as well



//mvc
// Model → ma'lumotlar bilan ishlaydi
// View → foydalanuvchiga ko'rsatadi
// Controller → ikkalasini bog'laydi



// DI (Dependency Injection)



//we are using BSSR(ejs) we are using this to build our frontend