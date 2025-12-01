import { Umzug, SequelizeStorage } from "umzug";
import { dbConnection } from "./dbConnections";
import { QueryInterface } from "sequelize";

class MigrationsUmzug {

    private static _migrator_instance: Umzug<QueryInterface>|null;
    private constructor(){}

    public static async getInstance(): Promise<Umzug<QueryInterface>>
    {
        if(!MigrationsUmzug._migrator_instance){

            const sequelize = await dbConnection();
            if (!sequelize) {
                throw new Error("Sequelize instance is not available");
            }

            const migrator = new Umzug({
                migrations: { glob: "src/db/migrations/*.ts" },
                context: sequelize!.getQueryInterface(),
                storage: new SequelizeStorage({ sequelize }),
                logger: console,
            });

            MigrationsUmzug._migrator_instance= migrator;

            console.log("MigrationsUmzug instance created=======");
        }
        return MigrationsUmzug._migrator_instance;
    }
    
    // הפעלה של מיגרציות
    public static async runMigrations() :Promise<void> {

        console.log("Running migrations...");

        const migrator = await this.getInstance();
        await migrator.up();

        console.log("Migrations completed");
    }

    // ביטול של מיגרציה אחרונה
    static async runDown() {
        console.log("Reverting last migration...");

        const migrator = await this.getInstance();
        await migrator.down();
    }
}
export default MigrationsUmzug;


