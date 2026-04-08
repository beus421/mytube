import mongoose from 'mongoose'
import { db_name } from '../constants.js'

export const connectDb = async () => {
try {
    console.log('initiating connection to mongo')
    const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}/${db_name}`)
    console.log('connection to mongo successfull: ', connectionInstance.connection.host)
} catch (error) {
    console.error('Mongo DB Connection Error: ', error)
    process.exit(1)
}
}