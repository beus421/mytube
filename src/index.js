import {} from 'dotenv/config'
import { connectDb } from './db/index.js'
import { app } from './app.js'

connectDb()
.then(
    app.listen(process.env.PORT || 8000, ()=>{
    console.log('server is listening on port', process.env.PORT)
})
)
.catch((e)=>{
    console.log('Mongo Connection failed!!! ', e)
})

