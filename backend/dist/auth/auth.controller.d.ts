import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto.';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private authService;
    private usersService;
    constructor(authService: AuthService, usersService: UsersService);
    register(createUserDto: CreateUserDto): Promise<User>;
    login(req: any): Promise<{
        access_token: any;
    }>;
}
