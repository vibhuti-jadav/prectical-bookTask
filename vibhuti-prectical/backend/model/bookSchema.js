import mongoose from "mongoose";


const bookSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true,
        trim:true
    },
    author:{
        type:String,
        required:true,
        trim:true,
    },
    genre:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true,
    },
    publicationYear:{
        type:Number,
        required:true,
    },
    createdAt:{
        type:Date,
        default:Date.now
    }

})

const book = mongoose.model("book",bookSchema)

export default book;