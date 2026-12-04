import { IsEmail, IsNotEmpty, isString, IsString } from 'class-validator';

export class RegisterDto {
     @IsString()
     @IsNotEmpty()
     fullName: string;

     @IsEmail()
     @IsNotEmpty()
     email: string;

     @IsString()
     @IsNotEmpty()
     password: string;
}
