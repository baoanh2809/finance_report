import { config } from 'dotenv'
config()
export const envConfig = {
  port: process.env.PORT as string,
  host: process.env.HOST as string,
  dbName: process.env.DB_MONGO_NAME as string,
  mysqlHost: process.env.MYSQL_HOST as string,
  mysqlPort: process.env.MYSQL_PORT as string,
  mysqlUser: process.env.MYSQL_USER as string,
  mysqlPassword: process.env.MYSQL_PASSWORD as string,
  mysqlDatabase: process.env.MYSQL_DATABASE as string,
  mongoUri: process.env.MONGO_URI as string,

}
