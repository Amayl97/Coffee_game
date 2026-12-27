import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Item } from './items.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Item])],
})
export class ItemsModule {}