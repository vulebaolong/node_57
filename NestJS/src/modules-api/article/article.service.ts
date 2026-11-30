import { Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { FindAllArticleDto } from './dto/find-all-article.dto.js';
import { ArticleRepository } from '../../repositories/article.repository.js';

@Injectable()
export class ArticleService {
     constructor(private readonly articleRepository: ArticleRepository) {}
     
     create(createArticleDto: CreateArticleDto) {
          return 'This action adds a new article';
     }

     async findAll(findAllArticleDto: FindAllArticleDto) {
          const { page, pageSize, content, id, views } = findAllArticleDto;

          const offset = (page - 1) * pageSize;

          const data = await this.articleRepository.getList({ offset: offset, limit: pageSize, id, content, views });

          const totalItem = await this.articleRepository.count({ id, content, views });

          return {
               page: page,
               pageSize: pageSize,
               totalPage: Math.ceil(totalItem / pageSize),
               totalItem: totalItem,
               items: data,
          };
     }

     findOne(id: number) {
          return `This action returns a #${id} article`;
     }

     update(id: number, updateArticleDto: UpdateArticleDto) {
          return `This action updates a #${id} article`;
     }

     remove(id: number) {
          return `This action removes a #${id} article`;
     }
}
