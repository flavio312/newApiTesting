import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user.models';
import 'dotenv/config'

export const createUser = async (req:Request, res:Response): Promise<any>=>{
    const {username, email,password}= req.body;

    if (!username || !email || !password){
        return res.status(400).json({message: 'Faltan datos requeridos'});
    }

    try{
        const saltRounds = 10;
        const hasedPassword = await bcrypt.hash(password, saltRounds);
        const newUser = await User.create({
            username,
            email,
            password: hasedPassword
        });

        const message = {
            action:'User created successfully',
            id: newUser.getDataValue('id_User'),
            username
        }

        const secretKey = process.env.JWT_SECRET ||'';
        const token = jwt.sign({id: newUser.getDataValue('id_User')},secretKey,{
            expiresIn:'1h'
        });
        res.status(201).json({
            message:"Usuario creado exitosamente",
            data:newUser,
            token
        });
        console.log("Usuario creado con éxito:", message);
    }catch(error){
        res.status(500).json({ message: "Error al crear el usuario" });
        console.log(error);
    }
};
