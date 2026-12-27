import { Controller, Post, Body, UseGuards, Req, Get } from "@nestjs/common";
import {AuthService} from './auth.service.js'
import {RegisterDto} from "./dto/register.dto.js";
import {LoginDto} from "./dto/login.dto.js";
import { JwtAuthGuard } from "./guards/jwt_guard.guard.js";
import { Request } from 'express';


type AuthenticatedRequest = Request & {
  user: {
    userId: string;
    email: string;
  };
};

@Controller('auth')
export class AuthController{
    constructor(private readonly authService: AuthService){}

    @Post('/register')
    register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto){
        return this.authService.login(loginDto);
    }
    

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(@Req() req: AuthenticatedRequest){
        return req.user;
    }
}