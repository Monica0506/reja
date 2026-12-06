
const http = require('http')
const app= require('./app')

const server = http.createServer(app);
let PORT=3000
server.listen(PORT, function(){
    console.log(`the server is runnnng successfully on port:  ${3000}, http://localhost:3000`)
})
