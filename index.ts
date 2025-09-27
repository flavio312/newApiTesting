import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import sequelize from './src/config/database';
import loginRouter from './src/routes/login.routes';
import userRouter from './src/routes/user.routes'
import productRouter from './src/routes/products.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || '';

app.use(cors());
app.use(express.json());
app.use('/auth',loginRouter);
app.use('/users', userRouter);
app.use('/products', productRouter);

(async() => {
    try{
        await sequelize.sync({alter:true});
        console.log('Database connected and models synchronized.');
        app.get('/',(req,res)=>{
            res.json({
                message: 'API is running',
                status: 'OK',
                time: new Date().toISOString()
            });
        });
        app.use((error: any, req: any, res: any, next: any) => {
            console.error('Error no manejado:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor'
            });
        });
         app.listen(PORT, () => {
            console.log(`Servidor corriendo en el puerto ${PORT}`);
        });
    }catch(error){
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
})();