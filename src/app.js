import express from "express"
import allRoutes from "../src/modules/auth/auth.route.js" 
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended: true}))
// will add cookie parser lateron

app.use("/api/auth", allRoutes)

export default app