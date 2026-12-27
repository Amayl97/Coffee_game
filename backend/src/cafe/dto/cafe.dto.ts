import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateCafeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  cafe_name: string;
}