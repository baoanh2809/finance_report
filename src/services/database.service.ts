import { envConfig } from '@/constant/config';
import { createPool, Pool } from 'mysql2/promise';
import { MongoClient, Db } from 'mongodb'
class DatabaseService {
    private dbMySQLPool: Pool;
    private client: MongoClient;
    private dbMongo: Db;
    constructor() {
        this.dbMySQLPool = createPool({
            host: envConfig.mysqlHost,
            port: Number(envConfig.mysqlPort) || 3306,
            user: envConfig.mysqlUser,
            password: envConfig.mysqlPassword,
            database: envConfig.mysqlDatabase,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        });

        this.client = new MongoClient(envConfig.mongoUri);
        this.dbMongo = this.client.db(`${envConfig.dbName}`);
    }

    async connect() {
      try {
        await this.dbMongo.command({ping: 1});
        console.log('✅ Connected to MongoDB successfully');
        await this.dbMySQLPool.getConnection();
        console.log('✅ Connected to MySQL successfully');
      } catch (error) {
        console.error('❌ Failed to connect to MongoDB:', error);
        throw error;
      }
    }
}

const databaseService = new DatabaseService()
export default databaseService