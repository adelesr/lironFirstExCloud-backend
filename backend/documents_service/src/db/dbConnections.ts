import { PostgreSqlConnection } from '../config/postgresql';


export const dbConnection=async()=>{
    if(!process.env.DB_USERNAME||!process.env.DB_NAME||!process.env.DB_PORT||!process.env.DB_PASSWORD||!process.env.DB_HOST)
        throw new Error("Db details are invalid");
    return await PostgreSqlConnection.getInstance();
}
