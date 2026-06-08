import mongoose from "mongoose";

const connectDb = async () => {
    const connect = await mongoose.connect(process.env.MONGODB_URI)
    // console.log(connect)
    console.log("mongo db connected:", connect.connection.host)
    return connect
}

mongoose.connection.on('connected', () => {
    console.log(`MongoDb Connected From Connection Event Listner`)
})

export default connectDb
