import { Sequelize } from 'sequelize-typescript';
import { getEnvVar} from '../../config';
import { logInfo, logError } from '../../helpers';
import { isDevelopment } from '../../config';
import { User } from '../models/user.model';
import { Service } from 'typedi';

@Service()
export class Database {
  private sequelize: Sequelize;

  constructor() {
    this.sequelize = new Sequelize({
      database: getEnvVar('DB_NAME'),
      username: getEnvVar('DB_USER'),
      password: getEnvVar('DB_PASSWORD'),
      host: getEnvVar('DB_HOST'),
      dialect: getEnvVar('DB_DIALECT') as any,
      models: [User],
    });
  }

 async connect(): Promise<void> {
    try {
      await this.sequelize.authenticate();
      console.log('Database connection established successfully.');

      // In development, force sync to recreate tables
      // In production, just sync without dropping
      if (isDevelopment()) {
        await this.sequelize.sync({ force: true });
        console.log('Database synchronized (force mode).');
      } else {
        await this.sequelize.sync();
        console.log('Database synchronized.');
      }
    } catch (error) {
      console.error('Unable to connect to the database:', error);
      throw error;
    }
  }

  getSequelize(): Sequelize {
    return this.sequelize;
  }

  async disconnect(): Promise<void> {
    await this.sequelize.close();
  }
}