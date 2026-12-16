console.log("web serverni boshlash")

const express = require('express')
const app = express()
//core package
const { Script } = require('vm') //destructure / to use js in other muhit
//mongodb shaqirish


const db = require("./server").db()
const mongodb = require("mongodb")
const { compose } = require('stream')


//1 kirish kode

app.use(express.static('public')) // middleWare design pattern => public  folderni tashqi muhitga ochib berish uchun hizmat qiladi
app.use(express.json()) // middleWare design pattern RESTAPI uchhun hizmat qiladi
app.use(express.urlencoded({ extended: true })); // middleWare design pattern  HTML <form> orqali yuborilgan ma'lumotlarni req.body ichida olish uchun kerak.


//2 session (Authentication) login qilish uchun kerak boladi


//3 views code bu bizning frontenddimiz qayerda ekanini korsatib undan foydalanishga yordam beradi. 
app.set("views", "views")
app.set("view engine", "ejs")


app.post('/create-item', (req, res) => {
    console.log("user entered here /create-item")
    console.log(req.body)
    const new_reja = req.body.reja
    db.collection('plans').insertOne({ reja: new_reja }, (err, data) => {
        console.log(data.ops)
        res.json(data.ops[0])
    })
})

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id) }, (err, data) => {
        res.json({ state: "success" })
    })
})


app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log(data)
    db.collection("plans").findOneAndUpdate(
        { _id: new mongodb.ObjectId(data.id) },
        { $set: { reja: data.new_input } }, function (err, data) {
            res.json({ state: "success" })
        }
    )
})

app.post("/delete-all", (req, res) => {
    db.collection("plans").deleteMany({}, (err, result) => {
        if (err) {
            return res.json({ state: "error" })
        }

        res.json({ state: "all plans are deleted" })
    })
})
//4 routing code

app.get("/hello", function (req, res) {
    // res.end("hello world")
    res.end(`<h1 style="background:red">"hello world by me" </h1>`)
})


app.get("/gift", function (req, res) {  //mana shu kodni ishga tushir.

    res.end(`<h1 style="background:red">"sz sovgalar bolimidasz" </h1>`)
})


app.get("/author", function (req, res) {

    res.render("author", { user: user })  // ejs ni html qiladi
})

app.get('/', function (req, res) {
    console.log("user entered here /")
    db.collection('plans').find().toArray((err, data) => {
        if (err) {
            console.log(err)
            res.end("smth went wrong")
        } else {



            res.render("reja", { items: data })

        }
    })

})




module.exports = app

