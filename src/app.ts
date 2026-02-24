import 'reflect-metadata';
import {createExpressServer, useContainer} from 'routing-controllers';
import express, { Express, Request, Response } from 'express';
import { Container } from 'typedi';
import { httpLogger } from "./infrastructure/httpLogger";
import { AuthController } from './controllers/auth.controller';



useContainer(Container); // Tell routing-controllers to use typedi container


/**
 * Create and configure Express application
 */
export function createApp(): Express {
  // Create express server with routing-controllers
  const app: Express = createExpressServer({
    controllers: [AuthController],
    cors: false,
    defaultErrorHandler: true,
    routePrefix: '',
  }) as Express;

 app.use(httpLogger); // Add HTTP request logging middleware

 app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Auth System API');
  });







  return app;
}
