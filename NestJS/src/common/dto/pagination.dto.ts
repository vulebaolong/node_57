import { Max, Min } from 'class-validator';

export class PaginationDto {
     @Min(1)
     page: number = 1;

     @Min(1)
     @Max(99999)
     pageSize: number = 3;
}
