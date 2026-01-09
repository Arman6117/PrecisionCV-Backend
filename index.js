import express from 'express'

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())

app.get("/api", (req,res)=> {2
    res.end("Hello from the server!")
})

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))