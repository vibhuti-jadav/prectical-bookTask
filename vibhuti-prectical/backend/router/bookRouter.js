import express from "express"
import bookController from "../controller/bookController.js"

const router = express.Router()

router.post("/add",bookController.addbook)

router.get("/allbook",bookController.allBooks)

router.get("/:id",bookController.specificBook)

router.patch("/:id",bookController.updateBook)

router.delete("/:id",bookController.deleteBook)

export default router