import { IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto.js';

export class FindAllArticleDto extends PaginationDto {
     @IsOptional()
     @IsNumber()
     id?: number;

     @IsOptional()
     @IsString()
     content?: string;

     @IsOptional()
     @IsNumber()
     views?: number;
}
