import express from 'express';
import handlebars from 'express-handlebars';
import {Server} from 'socket.io';
import mongoose from 'mongoose';

import productRouter from './routes/productRouter.js';
import cartRouter from './routes/cartRouter.js';
import viewsRouter from './routes/viewsRouter.js';
import __dirname from './utils/constantsUtil.js';
import websocket from './websocket.js';
import userRouter from './routes/userRouter.js';
import authRouter from './routes/authRouter.js';
import sessionRouter from './routes/sessionRouter.js'
import mailRouter from '../src/routes/mailRouter.js'
import dotenv from 'dotenv'
dotenv.config();

const app = express();


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Conectado a MongoDB")) 
.catch(err => console.error("Error de conexión a MongoDB:", err));

//Handlebars Config
app.engine('handlebars', handlebars.engine());
app.set('views', __dirname + '/../views');
app.set('view engine', 'handlebars');

//Middlewares
app.use(express.json({
    strict: false 
}));
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

//Routers
app.use('/api/products', productRouter);
app.use('/api/carts', cartRouter);
app.use('/', viewsRouter);
app.use('/api/user', userRouter)
app.use('/api/auth', authRouter)
app.use('/api/sessions', sessionRouter);
app.use('/api/mail', mailRouter);


const PORT = process.env.PORT || 3000 ; 

const httpServer = app.listen(PORT, () => {
    console.log(`Start server in PORT ${PORT}`);
});

const io = new Server(httpServer);

websocket(io);