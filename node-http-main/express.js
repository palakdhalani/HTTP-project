const express = require("express")
const app = express()

app.get('/', (req, res) => {
    res.send('<h1>Welcome to our App</h1>')
})

app.listen(3000, () => {
    console.log('Server running...');
})