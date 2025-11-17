import httpError from "../middleware/errorHandling.js";
import book from "../model/bookSchema.js"



const addbook = async(req,res,next)=>{

    try {
        
        const {title , author , genre , price , publicationYear , createdAt} = req.body;

        const newData = {
            title,
            author,
            genre,
            price,
            publicationYear,
            createdAt
        }

        const savedData = new book(newData)

        await savedData.save()

        if(!savedData){
            return next(new httpError("book can't added",400))
        }

        res.status(201).json({message:"book information successfully added",savedData})

       

    } catch (error) {
        next(new httpError(error.message))
    }
}

const allBooks = async(req,res,next)=>{
    try {
        
        const bookData =await book.find({})

        if(!bookData){
            return next(new httpError("books are not here !!",400))
        }

        res.status(200).json({message:"all books here",bookData})


    } catch (error) {
        next(new httpError(error.message))
    }
}

const specificBook = async(req,res,next)=>{
    try {
        
        const id = req.params.id;

        const newData = await book.findById(id)

        if(!newData){
            return next(new httpError("book id not found",400))
        }

        res.status(200).json({message:"book are here ",newData})

    } catch (error) {
        next(new httpError(error.message))
    }
}

const updateBook = async(req,res,next)=>{
    try {
        
        const id = req.params.id

        const existingbook = await book.findById(id)

        if (!existingbook){
            return next(new httpError("book not find",400))
        }

        const updates = Object.keys(req.body)

        const allowfield = ["title" , "author" ,"genre","price","publicationYear","createdAt"]

        const isValidUpdates = updates.every((field)=>allowfield.includes(field))

        if(!isValidUpdates){
            return next(new httpError("only allow field can be updated",400))
        }

        updates.forEach((update)=>{
            existingbook[update] = req.body[update]
        })

        await existingbook.save()

        res.status(200).json({message:"book information updated successfullyy",existingbook})


    } catch (error) {
        next(new httpError(error.message))
    }
}

const deleteBook = async(req,res,next)=>{

    try {
        
        const id = req.params.id

        const newData =await book.findByIdAndDelete(id)

        if(!newData){
            return next(new httpError(error.message))
        }

        res.status(200).json({message:"books deleted successfully"})


    } catch (error) {
        
    }
}


export default {addbook , allBooks , specificBook , updateBook , deleteBook}