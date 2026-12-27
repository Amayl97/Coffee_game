import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {User} from "../user/user.entity.js"
import {RegisterDto} from "./dto/register.dto.js";
import {LoginDto} from "./dto/login.dto.js";
import {JwtService} from "@nestjs/jwt";
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService{
    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>, private readonly jwtService: JwtService,){}

    async register(registerDto: RegisterDto){
        //registration logic
        const {username, email, password} = registerDto;
        const existingUser = await this.userRepository.findOne({
            where:{email},
        })

        if(existingUser){
            throw new ConflictException("User already exist with this email!");
        }

        const hash_password = await bcrypt.hash(password, 12);
        const newUser = this.userRepository.create({
            username,
            email,
            password:hash_password,
        });

        // save user
        const saved_user = await this.userRepository.save(newUser);
        // Never return the password
        const {password: _, ...userWithoutPassword} = saved_user;
        
        return{
            message:"Registration successful",
            user:userWithoutPassword,
        };
    }

    async login(loginDto: LoginDto){
        //login logic
        const {email, password} = loginDto;

        const user = await this.userRepository.findOne({
            where: {email},
        });

        if(!user){
            throw new ConflictException("User doesn't exist!")
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            throw new ConflictException("Invalid email or password")
        }
        
        user.last_active = new Date();
        await this.userRepository.save(user);

        // Generate JWT payload
        const payload = {
            sub: user.user_id,
            email: user.email,
        };
        
        // Sign Token
        const accessToken = await this.jwtService.signAsync(payload);

        const {password: _, ...userWithoutPassword} = user;

        return{
          message: "Login Successful",
          access_token: accessToken,
          user:userWithoutPassword,
        }

    }
}