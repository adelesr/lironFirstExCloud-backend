import https from 'https';
import fs from 'fs';
import { dbConnection } from './db/dbConnections';
import app from './app';
import MigrationsUmzug from './db/umzug';
import path from 'path';


const start = async () => {
    const PORT = process.env.PORT || 3040;

    const keyPath =
      process.env.HTTPS_KEY_PATH ||
      path.join(__dirname, '..', 'certs', 'server.key');
    
    const certPath =
      process.env.HTTPS_CERT_PATH ||
      path.join(__dirname, '..', 'certs', 'server.cert');

    //search if https key and cert files exist
    const iskey_exsist=fs.existsSync(process.env.HTTPS_KEY_PATH || keyPath);
    const iscert_exsist=fs.existsSync(process.env.HTTPS_CERT_PATH || certPath);
    if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
      console.error("Key path:", keyPath);
      console.error("Cert path:", certPath);
      throw new Error("HTTPS key or cert file not found");
    }

    const httpsOptions = {
      key: fs.readFileSync(keyPath),
      cert: fs.readFileSync(certPath),
    };
    await dbConnection();

    if (process.env.NODE_ENV?.toLowerCase() === "production"|| process.env.NODE_ENV?.toLowerCase() ==="prod") {
        await MigrationsUmzug.runMigrations();
      }
    https.createServer(httpsOptions, app).listen(PORT, () => {
      console.log(`HTTPS backend server is running on https://localhost:${PORT}`);
    });
}
start();