const express = require("express")
const path = require("path")
const app = express()

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`)
    next()
})

app.use(express.json())

const users = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aditi" }
]

app.get("/", (req, res) => {
    res.send("Welcome to My Express Server")
})

app.get("/about", (req, res) => {
    res.send("This project demonstrates Express routes, middleware, and static HTML.")
})

app.get("/contact", (req, res) => {
    res.send("Contact the project team at contact@example.com.")
})

app.get("/api/users", (req, res) => {
    res.json(users)
})

app.post("/api/users", (req, res) => {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : ""
    if (!name) {
        return res.status(400).json({ error: "A non-empty name is required." })
    }

    const id = users.reduce((highestId, currentUser) => Math.max(highestId, currentUser.id), 0) + 1
    const newUser = { id, name }
    users.push(newUser)

    return res.status(201).json(newUser)
})

app.get("/message", (req, res) => {
    res.json({
        message: "Welcome to express-server"
    })
})

app.post("/submit", (req, res) => {
    res.send("Form submitted")
})

app.get("/user/:id", (req, res) => {
    res.send(`User id:${req.params.id}`)
})

app.get("/hello/:name", (req, res) => {
    res.send(`Hello ${req.params.name}`)
})

app.get("/weather/:city", (req, res) => {
    return res.send({ "city": "Delhi", "temp": "30°C" })
})

app.use(express.static(path.join(__dirname, "public")))

app.listen(3000, () => {
    console.log("Server is running on port number 3000");
})