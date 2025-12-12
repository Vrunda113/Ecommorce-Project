import express from 'express'
// import color from 'colors'
import dotenv from 'dotenv'
import morgan from 'morgan';
import connectdb from './config/db.js';
import authRoute from './routes/authRoute.js'
import cors from 'cors'

dotenv.config();

connectdb()

const app=express();
app.use(cors())
app.use(express.json());
app.use(morgan('dev'))

const PORT=process.env.PORT;

//routes
app.use('/api/v1/auth',authRoute);


app.get("/",(req,res)=>{
    res.send(
        // message:'Welcome',
        "<h1>Hello</h1>"
    );
})

app.listen(PORT,()=>{
    console.log('App is running'.bgBlue.black);
})