import {IsNotEmpty, MaxLength, MinLength, IsEmail, IsString} from 'class-validator';


export class RegisterDto{
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    username!: string;

    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @MinLength(8)
    @MaxLength(72)
    password!:string;
}