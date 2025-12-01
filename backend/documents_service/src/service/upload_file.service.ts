import AwsSingleton from "../config/cloud.config";
import { S3 } from "aws-sdk";
import { inject, injectable } from "inversify";
import { IMetaDataBase, IMetaDataFromS3DTO, ISaveMetaDataDTO } from "../dto's/uploadFileService.dto";
import STRINGS from "../utils/strings";
import { IFileRepository } from "../interfaces/IFileRepository";

export interface IUploadFileService {
    uploadFileToS3(file: Express.Multer.File): Promise<S3.ManagedUpload.SendData>;
    saveMetaData(metadata: IMetaDataFromS3DTO): Promise<String>;
}
@injectable()
export default class UploadFileService {
        constructor(
            @inject(STRINGS.IFileRepository) private fileRepository: IFileRepository
        ) {}
    async uploadFileToS3(file: Express.Multer.File): Promise<S3.ManagedUpload.SendData> {
        // Logic to upload file to S3 using AWS SDK
        const params = {
            Bucket: process.env.AWS_S3_BUCKET_NAME as string,
            Key: file.originalname,
            Body: file.buffer,
            ContentType: file.mimetype,
        };
        const s3: AWS.S3= AwsSingleton.getInstance() as AWS.S3;
        if(!s3){
            throw new Error("Failed to get S3 instance");
        }
        const res: S3.ManagedUpload.SendData= await s3.upload(params).promise().catch((err)=>{
            throw new Error(`Failed to upload file to S3: ${err.message}`);
        });
        // TODO: upload params to S3 and return the resulting key/URL
        return res;
    }
    async saveMetaData(metadata: IMetaDataFromS3DTO): Promise<String> {
        console.log("Saving metadata: --- service ---", metadata);
        const file= await this.fileRepository.createFileMetaData(metadata);
        console.log("File metadata saved: ", file);
        return file? "saved successfully": Promise.reject(new Error("Failed to save metadata"));
    }
    async getMetaDataByS3Key(nameOfFile: string): Promise<Partial<IMetaDataBase> | null> {
        const file= await this.fileRepository.getFileMetaDataByS3Key(nameOfFile);
        return file? {
            s3Key: file.s3Key,
            filename: file.fileName,
            size: file.size,
            contentType: file.contentType,
            uploadTimestamp: file.uploadTimestamp
        }: null;
    }

}