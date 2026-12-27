import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { CafeService } from './cafe.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt_guard.guard.js';
import {CreateCafeDto} from "./dto/cafe.dto.js";
import type { Request } from 'express';

type AuthenticatedRequest = Request & {
  user: {
    userId: string;
    email: string;
  };
};

@Controller('cafe')
export class CafeController {
  constructor(private readonly cafeService: CafeService) {}

  @UseGuards(JwtAuthGuard)
  @Post('/create')
  create(
    @Body() createCafeDto: CreateCafeDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.cafeService.createCafe(
      createCafeDto.cafe_name,
      req.user.userId,
    );
  }
}