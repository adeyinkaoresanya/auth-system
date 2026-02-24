import { Service } from 'typedi';
import { UserDAO } from '../data';
import bcrypt from 'bcryptjs';
import { signToken, verifyToken} from '../security/jwt';
import { logInfo, logWarn, logError } from '../helpers';

@Service()
export class AuthService {
    constructor(private userDAO: UserDAO) {}

   async register(email: string, password: string) {
        try {
            // 1. Check if user already exists to provide a better error
            const existingUser = await this.userDAO.findByEmail(email);
            if (existingUser) {
                logWarn(`Registration attempt for existing email: ${email}`);
                throw new Error('User already exists');
            }

            // 2. Hash and Save
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await this.userDAO.createUser(email, hashedPassword);

            // 3. Return token
            return { token: signToken({ id: user.id, email: user.email }) };
        } catch (error) {
            logError(error, 'Error registering user');
            // Re-throw the error so the Controller knows something went wrong!
            throw error; 
        }
    }

    async login(email: string, password: string) {
        const user = await this.userDAO.findByEmail(email);
        if (!user) {
            logWarn(`invalid credentials for email: ${email}`);
            throw new Error('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            logWarn(`invalid credentials for email: ${email}`);
            throw new Error('Invalid credentials');
        }

        return { token: signToken({ id: user.id, email: user.email }) };
    }
}