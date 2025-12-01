import { injectable } from "inversify";
import { FileModel } from "../db/models/file.model";
import { IMetaDataFromS3DTO } from "../dto's/uploadFileService.dto";


@injectable()
export default class FileRepository {
    constructor() {}

    async createFileMetaData(metadata:IMetaDataFromS3DTO ): Promise<FileModel> {
        const saveInDb= await FileModel.create({
            fileName: metadata.fileKey.split("/").pop() as string, 
            contentType: metadata.mimeType,
            size: metadata.size,
            s3Bucket: metadata.bucket,                       
            documentType: metadata.docType ?? null,
            status: metadata.status ?? null,
            hash: metadata.hash ?? null,
            uploadTimestamp: metadata.uploadedAt, 
            s3Key: metadata.fileKey
        });
        if(!saveInDb){
            throw new Error("Failed to save file metadata in DB");
        }
        return saveInDb;
    }
    async getFileMetaDataByS3Key(nameOfFile: string): Promise<FileModel | null> {
        const file= await FileModel.findOne({ where: { filename: nameOfFile } });
        return file? file: null;
    }
}