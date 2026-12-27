import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import {Cafe} from "./cafe.entity.js"

@Injectable()
export class CafeService{
    constructor(
        @InjectRepository(Cafe)
        private cafeRepository: Repository<Cafe>,
    ){}

    async createCafe(cafeName: string, userId: string){
        const existingCafe = await this.cafeRepository.findOne({
            where:{
                user: {user_id:userId},
            },
        })

        if(existingCafe){
            throw new ConflictException('You already have a cafe')
        }

        const cafe = this.cafeRepository.create({
            cafe_name:cafeName,
            user: {user_id: userId},
        });

        return await this.cafeRepository.save(cafe);
    }
}