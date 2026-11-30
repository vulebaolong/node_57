import { Injectable } from '@nestjs/common';
import { db } from '../common/prisma/db.js';

@Injectable()
export class ArticleRepository {
     async getList({ limit, offset, id, content, views }: any) {
          let query = db.orm.public.Articles;

          if (id != null) {
               query = query.where({ id: id });
          }

          if (content) {
               query = query.where((a) => {
                    return a.content.ilike(`%${content}%`);
               });
          }

          if (views != null) {
               query = query.where({ views: views });
          }

          const result = await query
               .limit(limit)
               .offset(offset)
               .orderBy((a) => {
                    return a.createdAt.desc();
               })
               .all();

          return result;
     }
     async count({ id, content, views }: any) {
          let query = db.orm.public.Articles;

          if (id != null) {
               query = query.where({ id: id });
          }

          if (content) {
               query = query.where((a) => {
                    return a.content.ilike(`%${content}%`);
               });
          }

          if (views != null) {
               query = query.where({ views: views });
          }

          const result = await query.aggregate((a) => {
               return {
                    total: a.count(),
               };
          });

          return result.total;
     }
}
