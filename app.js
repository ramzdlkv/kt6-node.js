import express from "express"
import path from "path"
import fileUpload from "express-fileupload"
import 'dotenv/config'
import connect from "./src/config/db.js"
import { fileURLToPath } from "url"
import userRouter from "./src/routes/userRoute.js"
import categoryRouter from "./src/routes/CategoryRoute.js"
import boatRouter from "./src/routes/boatRouter.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
app.use(express.json())

app.use(fileUpload({}))
app.use('/uploads', express.static(path.resolve(__dirname, "uploads")))


connect()

app.use("/api/boat" , boatRouter)
app.use("/api/user", userRouter)
app.use("/api/category", categoryRouter)

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
    console.log("Сервер успешно запущен:", `http://localhost:${PORT}`)
})