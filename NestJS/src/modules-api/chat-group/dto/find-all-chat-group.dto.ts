import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto.js';

export class FindAllChatGroupDto extends PaginationDto {
     @IsString()
     @IsOptional()
     name?: string;
}
