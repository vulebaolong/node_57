import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto.js';

export class FindAllUserDto extends PaginationDto {
     @IsOptional()
     @IsNumber()
     id?: number;

     @IsOptional()
     @IsString()
     email?: string;
}
