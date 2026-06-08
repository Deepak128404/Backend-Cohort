import app from "./src/app.js";
import 'dotenv/config'
import connectDb from "./src/common/config/db.js";



const start = async () => {
    // connect to db

    await connectDb() // see lateron
    app.listen(port, () => {
        console.log(`app is listening on port: ${port} on environment: ${process.env.PORT} `)
    })
}



start().catch((err) => {

    console.error("cannot start server", err)
    process.exit(1)
})

const port = process.env.PORT || 8000
