import sequelize from "../config/database";

export const connectDB = async(): Promise<void> => {
    try{
        await sequelize.authenticate();
        console.log('Database connected...');

        //sincronizar modelos en desarrollo
        if(process.env.NODE_ENV === 'development'){
            await sequelize.sync({ alter: true });
            console.log('All models were synchronized successfully.');
        }
    }  catch(error){
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}

export default sequelize;