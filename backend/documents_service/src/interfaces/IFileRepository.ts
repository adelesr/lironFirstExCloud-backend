import { FileModel } from "src/db/models/file.model";
import { IMetaDataFromS3DTO } from "src/dto's/uploadFileService.dto";

export interface IFileRepository {
    createFileMetaData( metadata: IMetaDataFromS3DTO ): Promise< FileModel >;
    getFileMetaDataByS3Key( nameOfFile: string ): Promise< FileModel | null >;
}