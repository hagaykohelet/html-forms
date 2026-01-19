import express from 'express'
import 'dotenv/config'
import mongoConnect from './db/mongo_connection.js'
const app = express()
const PORT = 3000
const db = await mongoConnect({
    uri: process.env.MONGO_DB,
    dbname: "kodkod"
})


app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.post('/register', async (req, res) => {
    try {
        const newForm = req.body
            newForm["createdAt"] = new Date()
        const result = await db.collection("students").insertOne(newForm)
        res.status(200).send("students added")
    } catch (err) {
        res.send(String(err))
    }
})

app.get('/students', async (req, res) => {
    try {
        const students = await db.collection("students").find().toArray();
        if (students.length === 0) {
            return res.status(400).send("this collection are empty")
        }
        return res.status(200).send(students)
    } catch (err) {
        return res.status(400).send(String(err))
    }
})





app.listen(PORT, () => {
    console.log("server running....");
})