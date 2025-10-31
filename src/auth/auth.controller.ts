import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth') //auth for prefix in route
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}
  @Post('user/register')
  async register(@Body() registerDto: RegisterDto) {
    const result = this.authService.registerUser(registerDto);
    return result;
  }
  @Post('user/login')
  async login(@Body() loginDto: LoginDto) {
    const result = this.authService.loginUser(loginDto);
    return result;
  }

  @UseGuards(AuthGuard)
  @Get('user/profile')
  async getProfile(@Request() req) {
    let result = await this.userService.findUserById(req.user.sub);
    if (!result) {
      return {
        message: 'user not found',
        data: null,
      };
    }

    // clone and remove sensitive fields before returning
    const { password, ...safeUser } = result.toObject
      ? result.toObject()
      : { ...result };

    return {
      message: 'get profile',
      data: safeUser,
    };
  }

  @Post('admin/register')
  async adminRegister(@Body() registerDto: RegisterDto) {
    const role = 'admin';

    const result = await this.authService.registerUser(registerDto, role);
    return result;
  }
  @Post('admin/login')
  async adminLogin(@Body() loginDto: LoginDto) {
    const result = this.authService.loginUser(loginDto);
    return result;
  }
}
