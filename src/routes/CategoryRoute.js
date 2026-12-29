import categoryController from "../controllers/categoryController.js";
import { Router } from "express";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";
const categoryRouter = Router()


categoryRouter.get("/getcategories" , auth.authUser,  categoryController.getAllCategories)
categoryRouter.post("/addcategory" ,auth.authUser, categoryController.createCategories)

export default categoryRouter