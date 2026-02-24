import 'reflect-metadata';
import 'dotenv/config';
import { createApp } from './app';
import { initializeDatabase } from './data/database/database.bootstrap';
import { getEnvVar} from './config/environment.config';
//import {logger} from './shared/logger';

async function bootstrap(): Promise<void> {
  const PORT = parseInt(getEnvVar('PORT', '5050'), 10);
  const APP_URL = getEnvVar('APP_URL', `http://localhost:${PORT}`);


  await initializeDatabase();
    const app = createApp();

    const server = app.listen(PORT, () => {
    console.log('Server started at', { url: APP_URL });
  });


}


bootstrap().catch((err) => {
  console.log('Fatal startup error', { err });
  process.exit(1);
});



