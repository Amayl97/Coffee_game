import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {ConfigModule, ConfigService} from '@nestjs/config';
import { AuthModule } from './auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CafeModule } from './cafe/cafe.module.js';
import { OrderModule } from './order/order.module.js';
import { OrderItemModule } from './orderItem/orderItem.module.js';
import { ItemsModule } from './items/items.module.js';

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
    CafeModule,
    OrderModule,
    OrderItemModule,
    ItemsModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
