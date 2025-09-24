import { Router } from "express"
import { createItem, getAllItems } from "../controllers/itemController.js"

const router= Router()
 
router.route("/create").post(createItem)
router.route("/items-list").get(getAllItems)


export default router