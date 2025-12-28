import mongoose, { Schema } from "mongoose";

const todoSchema = new mongoose.Schema({
    text:{
        type:"string",
        required:true
    },
    completed:{
        type:"Boolean",
        default:false
    },
    
},{timestamps:true})

const todo = mongoose.model("todo",todoSchema)

export default todo