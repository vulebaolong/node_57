import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
     @IsString()
     @IsEmail()
     @IsNotEmpty()
     @ApiProperty({ example: 'long@gmail.com' })
     email: string;

     @IsString()
     @IsNotEmpty()
     @ApiProperty({ example: 'aA@123' })
     password: string;
}
