export interface IMetaDataBase {
    filename: string;
    contentType: string;
    size: number;
    uploadTimestamp: Date;
    s3Key: string;
    s3Bucket: string;
   

}
export interface IMetaDataFromS3DTO {
  bucket: string,
  fileKey: string, //"documents/123/invoice.pdf"
  size: number,
  mimeType: string,
  hash: string,
  uploadedAt: Date,
  docType: string,
  status: "processed" | "ready",
}

export interface ISaveMetaDataDTO extends IMetaDataBase {

}

