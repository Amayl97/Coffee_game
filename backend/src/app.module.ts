import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {ConfigModule, ConfigService} from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
    isGlobal:true
   }),
   TypeOrmModule.forRootAsync({
    imports:[ConfigModule],
    inject:[ConfigService],
    useFactory: (configService: ConfigService) => ({
      type:'mysql' as const,
      host:configService.get<string>('DB_HOST'),
      port:configService.get<number>('DB_PORT'),
      username:configService.get<string>('DB_USERNAME'),
      password:configService.get<string>('DB_PASSWORD'),
      database:configService.get<string>('DB_DATABASE'),
      autoLoadEntities: true,
      synchronize: true,
    }),
   }),
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
