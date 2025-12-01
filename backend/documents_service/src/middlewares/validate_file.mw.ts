import multer from "multer";
import {allowedMimeTypes} from "../utils/allowFileType";
import { Request, Response, NextFunction } from "express";
import { CustomError } from "./error.mw";
const validateFile = (req:Request, res:Response, next:NextFunction) => {
    if (!req.file) {
        return res.status(400).send({ error: "No file provided" });
    }
      multer({
            storage: multer.memoryStorage(),
            limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
            fileFilter: (req, file, cb) => {
                if(allowedMimeTypes.includes(file.mimetype)) {
                    cb(null, true);
                    next();
                }else cb(null, false);
            }
        })
}

export const validateFileRes=(req: Request, res:Response, err:Error) => {
  validateFile(req, res, (err) => {
    const { file } = req.body;
    if(!file){
      throw new CustomError("No file provided", 400);
    }
    if(err){
      if(file.mimetype.toLowerCase().includes("application")){
        throw new CustomError("File must be of types from - PDF, docs,x-canvas,zip ", 400);
      }
      else if(file.mimetype.toLowerCase().includes("image") || file.mimetype.toLowerCase().includes("video")){
        throw new CustomError("File must be of types from - jpeg,png,gif,bmp,webp,tiff,svg,videos ", 400);
      }
      else throw new CustomError("Invalid file type", 400);
    }
    res.status(200).send({ message: "File is valid" });
  });}