import {Container} from "inversify";
import UploadFileController, { IUploadFileController } from "../controllers/upload_files.controller";
import STRINGS from "../utils/strings";
import UploadFileService, { IUploadFileService } from "../service/upload_file.service";
import { IFileRepository } from "../interfaces/IFileRepository";
import FileRepository from "../repositories/files.repo";

const container = new Container();
container.bind<IUploadFileService>(STRINGS.IUploadFileService).to(UploadFileService);
container.bind<IUploadFileController>(STRINGS.IUploadFileController).to(UploadFileController);
container.bind<IFileRepository>(STRINGS.IFileRepository).to(FileRepository);
export default container;