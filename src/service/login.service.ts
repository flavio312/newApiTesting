import {Response,Request} from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from '../models/user.models';
import 'dotenv/config'

export const loginUser = async (req:Request, res: Response): Promise<any>=>{

    const {email, password} = req.body;

    try{
        const user = await User.findOne({where:{email}});

        if(!user){
            return res.status(404).json({message:"Usuario no encontrado"});
        }

        const isMath = await bcrypt.compare(password, user.getDataValue('password'));
        if (!isMath){
            return res.status(401).json({message:"Contrasenia incorrecta"});
        }

        const secretKey = process.env.JWT_SECRET || '';
        const token = jwt.sign(
            {
                id: user.getDataValue('id_Usuario'),
                name:user.getDataValue('username'),
            },
            secretKey,{expiresIn:'1h'}
        );

        res.json({
            message:"Inicsio de sesion exitoso",
            token,
        });
    }catch(error){
        res.status(500).json({error:'Error al iniciar sesion'})
    }
}