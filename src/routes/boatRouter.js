import { Router } from "express";
import boatsController from "../controllers/boatsController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const boatRouter = Router()

boatRouter.get("/getboats" , boatsController.GetBoats)
boatRouter.get("/getboat" , boatsController.GetBoat)

boatRouter.delete("/deleteboat/:id" , auth.authUser , admin.checkAdmin , boatsController.DeleteBoat )
boatRouter.patch("/updateboat/:id" , auth.authUser , admin.checkAdmin , boatsController.UpdateBoat )
boatRouter.post("/addboat" , auth.authUser , admin.checkAdmin , boatsController.CreateBoat )

export default boatRouter