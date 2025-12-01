import { Request,Response, NextFunction } from "express";
import { MulterError } from "multer";


export class CustomError extends Error {
    message:string;
    statusCode:Number;
    constructor( message:string, statusCode:Number){
        super(message);
       this.message=message;
       this.statusCode=statusCode;
    }
}
export const ErrorHandlerMiddleWare=((err:unknown, req:Request, res:Response) => {
    if(err instanceof CustomError){
        return res.status(err.statusCode as number).send({ error: err.message });
    }
    if ((err instanceof Error)|| err instanceof MulterError) {
        console.error(err.stack);
        return res.status(400).send({ error: (err as Error).message });
    }
    res.status(500).send("Internal server error");
});
