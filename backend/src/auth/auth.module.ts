import { Module } from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import { AuthController } from "./auth.controller.js";
import {AuthService} from "./auth.service.js";
import {User} from "../user/user.entity.js";
import { JwtStrategy } from "./strategies/jwt.strategy.js";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";


@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        PassportModule,
        JwtModule.registerAsync({
            inject:[ConfigService],
            useFactory: (configService:ConfigService) => ({
                secret:configService.getOrThrow<string>('JWT_SECRET'),
                signOptions:{expiresIn: '1d'}
            })
        })
    ],
    controllers:[AuthController],
    providers:[AuthService, JwtStrategy],
})
export class AuthModule{}