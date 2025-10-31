import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}
  
  async registerUser(registerDto: RegisterDto,role?:string) {
    //check if email already exist
    console.log('registerdtp', registerDto);
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
   console.log('role---',role);
  
    const user = await this.userService.createUser({
      ...registerDto,
      role:role || 'user',
      password: hashedPassword,
    });
    console.log('userrr', user);
    // todo: remove role hardcoding
    const payload = { sub: user._id,role:'admin' };
    const token = await this.jwtService.signAsync(payload);
    return {
      message: 'User registered',
      token: token,
      user: {
        email: user.email,
       
        _id: user._id,
      },
    };
  }

  async loginUser(loginDto: LoginDto) {
    //check if email already exist
   
    const checkUser = await this.userService.findUserByEmail(loginDto);

    if(!checkUser){
      throw new Error('user not found')
    }
    const checkPassword = await bcrypt.compare(loginDto.password, checkUser.password);
     
      if(!checkPassword){
        throw new Error('password is incorrect')
      }
      const user = checkUser;
    const payload = { sub: user._id ,role:user.role};
    const token = await this.jwtService.signAsync(payload);
    return {
      message: 'User loggedin',
     token: token,
      user: {
        email: user.email,
        _id: user._id,
      },
    };
  }

}
