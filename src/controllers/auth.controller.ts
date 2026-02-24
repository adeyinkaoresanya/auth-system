import { JsonController, Post, Body } from 'routing-controllers';
import { Service } from 'typedi';
import {IAuthBody} from '../type';
import { AuthService } from '../services/auth.service';


@Service()
@JsonController('/auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('/register')
    async register(@Body() body: IAuthBody) {    
        return this.authService.register(body.email, body.password);
    }

    @Post('/login')
    async login(@Body() body: IAuthBody) {
        return this.authService.login(body.email, body.password);
    }
}