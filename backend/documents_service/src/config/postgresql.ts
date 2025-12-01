import { Sequelize} from 'sequelize-typescript';
import { FileModel } from '../db/models/file.model';

export class PostgreSqlConnection{
    private static instance: Sequelize|null;
    private constructor(){}

    public static async getInstance(){
        if(!PostgreSqlConnection.instance){
            // `postgres://${process.env.DB_USERNAME}:${process.env.DB_PASS}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`,
            // console.log("username:"+" "+process.env.DB_USERNAME+"   pass: "+process.env.DB_PASS+" host: "+process.env.DB_HOST+" port:"+process.env.DB_PORT+" dbName:"+process.env.DB_NAME);
            const sequelize= new Sequelize({
                dialect: "postgres",
                host: process.env.DB_HOST || "postgres",
                port: Number(process.env.DB_PORT) || 5432,
                username: process.env.DB_USERNAME!,
                password: process.env.DB_PASSWORD! ,
                database: process.env.DB_NAME! ,
                models:[FileModel]
            })
            this.instance=sequelize;
            console.log("PostgreSqlConnection instance created=======");
        }
            try{
                await this.instance!.authenticate();
                console.log(" Db connected succssesfuly");
                if(process.env.NODE_ENV==="development"){
                    await this.instance!.sync({alter:true});
                }
                console.log("db created succssesfully");
                // this.instance=sequelize;
            }catch(err){
                console.error("Unable to connect to the database: the error------", err);
                // process.exit(1);
                throw new Error("Database connection faild",);
            }
        
        return PostgreSqlConnection.instance;
    }
    public static async closeConnection(){
        if(PostgreSqlConnection.instance){
            await PostgreSqlConnection.instance.close();
            PostgreSqlConnection.instance=null;
        }
    }
    public static async deleteDb(){
        if(PostgreSqlConnection.instance){
            await PostgreSqlConnection.instance.drop({cascade:true});
            PostgreSqlConnection.instance=null;
        }
    }
}
