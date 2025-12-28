import express from "express"
import todo from "../models/todo.model.js"

const router = express.Router()

router.get("/", async (req, res) => {
    try {
        const todos = await todo.find()
        res.status(200).json(todos)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.post("/", async (req, res) => {
    try {
        const text = req.body.text
        const newtodo = await todo.create({ text })
        res.status(201).json(newtodo)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

router.patch("/:id", async (req, res) => {
    try {
        const selectedtodo = req.params.id
        const updatedtodo = await todo.findByIdAndUpdate(selectedtodo,
            {
                text: req.body.text,
                completed: req.body.completed
            },
            {
                new: true
            })
        res.status(200).json(updatedtodo)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
})

router.delete("/:id", async (req, res) => {
    try {
        const selectedtodo = req.params.id
        const deletedtodo = await todo.findByIdAndDelete(selectedtodo)

        if (!deletedtodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json({ message: `${deletedtodo.text} is deleted` })
    } catch (error) {
        res.status(404).json({ message: error.message })
    }
})

export default router