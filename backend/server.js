import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import todoRoutes from "./routes/todo.route.js"
import path from "path"

const PORT = process.env.PORT || 5000

dotenv.config()

const app = express()
app.use(express.json());

app.use("/api/todo",todoRoutes)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(Path.join(__dirname,"/frontend/dist")))
        app.get("*",(req,res)=>{
            res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"))
        })
}

app.listen(PORT, ()=>{
    connectDB()
    console.log("server running in 5000")
})