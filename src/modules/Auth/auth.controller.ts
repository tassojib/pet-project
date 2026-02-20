import { Request, Response } from "express";

const createUser=async(req:Request,res:Response)=>{
console.log(req.body)
}
export const AuthController = {
    // Add controller methods here
    createUser
    };