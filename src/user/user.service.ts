import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { LoginDto } from 'src/auth/dto/login.dto';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel:Model<User>){}
    async createUser(registerUserDto:RegisterDto){
        try{
            return await this.userModel.create({
                fName:registerUserDto.fName,
                lName:registerUserDto.lName,
                email:registerUserDto.email,
                password:registerUserDto.password,
                role:registerUserDto.role
            })

        }catch(err:unknown){
            console.log("err",err)
            const e = err as {code?:number}
            const Duplicate_key_code = 11000;

            if(e.code === Duplicate_key_code){
                throw new ConflictException("email already exists") 
            }
            throw err;
        }
      
    }
    async findUserByEmail(loginDto:LoginDto) {
        console.log("loginDto", loginDto)
       try{
        return await this.userModel.findOne({
            email:loginDto.email
        })
       }catch(err:unknown){
        throw err;
       }
    }
     async findUserById(id:string) {
     
       try{
        return await this.userModel.findOne({
            _id:id
        })
       }catch(err:unknown){
        throw err;
       }
    }
}

