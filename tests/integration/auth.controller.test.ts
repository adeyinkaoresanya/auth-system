// tests/integration/auth.controller.test.ts
import 'reflect-metadata'; // required for routing-controllers + typedi
import request from 'supertest';
import express from 'express';
import { useExpressServer, useContainer } from 'routing-controllers';
import { Container } from 'typedi';
import { AuthController } from '../../src/controllers/auth.controller';
import { AuthService } from '../../src/services/auth.service';

// --- Step 1: Class-based mock for AuthService ---
class AuthServiceMock {
  register = jest.fn().mockResolvedValue({ token: 'fake-token' });
  login = jest.fn().mockResolvedValue({ token: 'fake-token' });
}

describe('AuthController', () => {
  let app: express.Express;
  let authServiceMock: AuthServiceMock;

  beforeEach(() => {
    // --- Step 2: Reset DI container between tests ---
    Container.reset();

    // --- Step 3: Create a new mock instance ---
    authServiceMock = new AuthServiceMock();

    // --- Step 4: Register mock BEFORE server setup ---
    Container.set(AuthService, authServiceMock);

    // --- Step 5: Configure routing-controllers to use TypeDI container ---
    useContainer(Container);

    // --- Step 6: Create Express app ---
    app = express();

    // --- Step 7: Register controllers ---
    useExpressServer(app, {
      controllers: [AuthController],
      development: true, // helpful for debugging errors
    });
  });

  // --- Test 1: /auth/register returns token ---
  it('POST /auth/register returns token', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ email: 'test@example.com', password: '123456' });

    // Debug output if it fails
    if (res.status !== 200) {
      console.log('Error Body:', res.text);
    }

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ token: 'fake-token' });
    expect(authServiceMock.register).toHaveBeenCalledWith(
      'test@example.com',
      '123456'
    );
  });

  // --- Test 2: /auth/login handles errors ---
  it('POST /auth/login handles errors', async () => {
    // override the login mock for this test
    authServiceMock.login.mockRejectedValueOnce(new Error('Invalid credentials'));

    const res = await request(app)
      .post('/auth/login')
      .send({ email: 'wrong@example.com', password: 'wrongpass' });

    expect(res.status).toBe(500); // controller will return 500 for thrown error
  });
});