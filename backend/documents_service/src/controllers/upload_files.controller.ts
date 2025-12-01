import { NextFunction, Request, Response } from "express";
import UploadFileService from "../service/upload_file.service";
import { ErrorHandlerMiddleWare } from "../middlewares/error.mw";
import { inject } from "inversify";
import STRINGS from "../utils/strings";
import { validateSqlInjection } from "../utils/validations/sql_Injection.validation";

export interface IUploadFileController {
    uploadFile(req: Request, res: Response): Promise<Response | void>;
    saveMetaData(req: Request, res: Response): Promise<Response | void>;
    getMetaData(req: Request, res: Response): Promise<Response | void>;
}

export default class UploadFileController implements IUploadFileController {
    constructor( 
        @inject(STRINGS.IUploadFileService) private uploadFileService: UploadFileService
    ){}
    async uploadFile(req: Request, res: Response) : Promise<Response | void>{
        try {
            if (!req.file) {
                return res.status(400).send({ error: "No file provided" });
            }

            await this.uploadFileService.uploadFileToS3(req.file);
            return res.status(200).send({ message: "File uploaded successfully" });
        } catch (error) {
            ErrorHandlerMiddleWare(error, req, res);
        }
    }
    
    
    async saveMetaData(req: Request, res: Response): Promise<Response | void> {
        try{
            if(!req.body){
                console.log("No body in request");
                throw new Error("No metadata provided");
            }
            console.log("Entered to the controller", req.body);
            await this.uploadFileService.saveMetaData(req.body);
            return res.status(200).send({ message: "Save metadata endpoint" });
        }catch(error){
            ErrorHandlerMiddleWare(error, req, res);
        }
    }
    async getMetaData(req: Request, res: Response): Promise<Response | void> {
        try {
            const {fileKey} = req.body;
            if(!fileKey){
                throw new Error("No file name provided");
            }
            if(typeof fileKey !== "string"|| validateSqlInjection(fileKey)){
                throw new Error("Invalid file name provided");
            }
            const file= await this.uploadFileService.getMetaDataByS3Key(fileKey);
            if(!file){
                return res.status(404).send({ error: "File metadata not found" });
            }
            return res.status(200).send({ data: file });
        } catch (error) {
            ErrorHandlerMiddleWare(error, req, res);
        }
    }
}