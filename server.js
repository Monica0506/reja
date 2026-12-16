
const http = require('http')

const mongodb = require("mongodb")

let db;
const connectionString = "mongodb+srv://axmadovamohigul8_db_user:o8S3adAoilFSwd7n@reja.ecpzots.mongodb.net/"
mongodb.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true }, (err, client) => {
    if (err) console.log("error on connection MongoDB");
    else {
        console.log("MongoDB connection succeed")
        // console.log(client)
        module.exports = client
        const app = require('./app')
        const server = http.createServer(app);
        let PORT = 3000
        server.listen(PORT, function () {
            console.log(`the server is runnnng successfully on port:  ${3000}, http://localhost:3000`)
        })
    }
})
