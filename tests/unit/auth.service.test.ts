// auth.service.spec.ts
import { AuthService } from '../../src/services/auth.service';
import { UserDAO } from '../../src/data';
import bcrypt from 'bcryptjs';
import * as jwt from '../../src/security/jwt'

jest.mock('../../src/data'); // Jest replaces UserDAO with a mock class
jest.mock('bcryptjs'); // Jest replaces bcrypt functions with mocks
// 1. Tell Jest to mock the entire file
jest.mock('../../src/security', () => ({
  signToken: jest.fn(),
  verifyToken: jest.fn(),
}));

describe('AuthService', () => {
  let authService: AuthService;
  let userDAOMock: jest.Mocked<UserDAO>;

  beforeEach(() => {
    // Create a fresh mocked DAO before each test
    userDAOMock = new UserDAO() as jest.Mocked<UserDAO>;
    authService = new AuthService(userDAOMock);

    // Reset all mocks to clean state before each test
    jest.clearAllMocks();

    // Spy on JWT function in a type-safe way
 // Cast the result of spyOn to 'any' or a specific jest.SpyInstance
(jest.spyOn(jwt, 'signToken') as jest.SpyInstance).mockReturnValue('fake-jwt-token');
  });

  it('should register a new user', async () => {
    // Arrange: define input and mock outputs
    const email = 'test@example.com';
    const password = 'password123';

    // bcrypt.hash returns a fake hashed password
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');

    // UserDAO.createUser returns a fake user object
    userDAOMock.createUser.mockResolvedValue({
      id: 1,
      email,
      password: 'hashedPassword',
    } as any);

    // Act: call the method under test
    const result = await authService.register(email, password);

    // Assert: verify DAO was called with hashed password
    expect(userDAOMock.createUser).toHaveBeenCalledWith(email, 'hashedPassword');

    // Assert: verify returned token is the fake JWT
    expect(result).toEqual({ token: 'fake-jwt-token' });
  });

  it('should throw an error for login with non-existent user', async () => {
    // Arrange: mock DAO to return null for user not found
    const email = 'wrong@example.com';
    const password = '123456';
    userDAOMock.findByEmail.mockResolvedValue(null);

    // Act + Assert: login should throw "Invalid credentials"
    await expect(authService.login(email, password)).rejects.toThrow('Invalid credentials');
  });

  it('should throw an error for login with wrong password', async () => {
    // Arrange: mock DAO to return a user
    const email = 'test@example.com';
    const password = 'wrongPassword';
    userDAOMock.findByEmail.mockResolvedValue({
      id: 1,
      email,
      password: 'hashedPassword',
    } as any);

    // bcrypt.compare returns false for wrong password
    (bcrypt.compare as jest.Mock).mockResolvedValue(false);

    // Act + Assert
    await expect(authService.login(email, password)).rejects.toThrow('Invalid credentials');
  });

  it('should return a token for successful login', async () => {
    // Arrange: mock DAO to return a user
    const email = 'test@example.com';
    const password = 'password123';
    userDAOMock.findByEmail.mockResolvedValue({
      id: 1,
      email,
      password: 'hashedPassword',
    } as any);

    // bcrypt.compare returns true for correct password
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    // Act
    const result = await authService.login(email, password);

    // Assert
    expect(result).toEqual({ token: 'fake-jwt-token' });
  });
});