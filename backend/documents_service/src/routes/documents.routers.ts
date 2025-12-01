import { Router } from "express";
import { validateFileRes } from "../middlewares/validate_file.mw";
import container from "../config/inversify";
import { IUploadFileController } from "../controllers/upload_files.controller";

export const documentsRouter = Router();

const controller:IUploadFileController= container.get("IUploadFileController");

documentsRouter.post("/validate-doc", (req,res,next)=>validateFileRes
);
documentsRouter.get("/upload-doc", (req,res,next)=>validateFileRes,
(req,res)=>controller.uploadFile(req,res)
);
documentsRouter.post("/getMetaData", (req,res,next)=>controller.getMetaData(req,res));
documentsRouter.post("/saveMetaData", (req,res,next)=>controller.saveMetaData(req,res));