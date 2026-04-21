import connect from "../config/db.js";
import * as UserModel from "../model/UserModel.js";

export const register = async (req, res, next) =>{
    const {
        firstName,
        lastName,
        dob,
        course,
        major,
        status,
        address,
        email, 
        password} = req.body;
    
    //get Connection
    const conn = await connect();
    try{
        const userProfile = {firstName, lastName, dob, course, major, status, address};
        const user = await UserModel.createUser(userProfile, email, password, conn);
        conn.release();
        res.status(201).json({
            success: true,
            message: [
                {result: "A new account has been created!"}
            ]
        });
    }catch(e){
        conn.release();
        next(e);
    }
}

export const login = async (req, res, next) =>{
    const {email, password} = req.body;

    //get Connection
    const conn = await connect();
    try{
        const token = await UserModel.login(email, password, conn);
        conn.release();
        res.status(200).json({
            success: true,
            message: [
                {result: "Login successful!"},
                token
            ]
        });
    }catch(e){
        conn.release();
        next(e);
    }
}