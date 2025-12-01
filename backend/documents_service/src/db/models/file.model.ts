import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({tableName: 'files', modelName:'File', timestamps: true})
export class FileModel extends Model{

    @Column({
        primaryKey: true,
        type:DataType.UUID,
        defaultValue: DataType.UUIDV4,
        unique: true,
        allowNull: false
    })
    file_id!: string;

    @Column({allowNull: false})
    fileName!: string;

    @Column({allowNull: false, type: DataType.STRING})
    contentType!: string;

    @Column({allowNull: false})
    size!: number;

    @Column({allowNull: false})
    s3Key!: string;

    @Column({allowNull: false})
    s3Bucket!: string;

    @Column({allowNull: true})
    documentType?: string;

    @Column({allowNull: true, type: DataType.ENUM("processed", "ready")})
    status? : "processed" | "ready";
    @Column({allowNull: true})
    hash?: string;

    @Column({allowNull: false})
    uploadTimestamp!: Date;
}