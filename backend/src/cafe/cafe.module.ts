import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CafeService } from "./cafe.service.js";
import { CafeController } from "./cafe.controller.js";
import { Cafe } from "./cafe.entity.js";


@Module({
    imports:[TypeOrmModule.forFeature([Cafe])],
    controllers:[CafeController],
    providers:[CafeService]
})

export class CafeModule{}