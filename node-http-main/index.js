const http = require("http")

const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type': 'text/html'})
    res.write("<h1>Welcome to our Website</h1>")
    res.end()
})

server.listen(5000, () => {
    console.log('Server running...');
})