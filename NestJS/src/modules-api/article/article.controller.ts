import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ArticleService } from './article.service.js';
import { CreateArticleDto } from './dto/create-article.dto.js';
import { FindAllArticleDto } from './dto/find-all-article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { ApiParam, ApiProperty } from '@nestjs/swagger';

@Controller('article')
export class ArticleController {
     constructor(private readonly articleService: ArticleService) {}

     @Post()
     create(@Body() createArticleDto: CreateArticleDto) {
          return this.articleService.create(createArticleDto);
     }

     @Get()
     findAll(@Query() findAllArticleDto: FindAllArticleDto) {
          return this.articleService.findAll(findAllArticleDto);
     }

     @Get(':id')
     findOne(@Param('id') id: string) {
          return this.articleService.findOne(+id);
     }

     @Patch(':id')
     update(@Param('id') id: string, @Body() updateArticleDto: UpdateArticleDto) {
          return this.articleService.update(+id, updateArticleDto);
     }

     @Delete(':id')
     remove(@Param('id') id: string) {
          return this.articleService.remove(+id);
     }
}
