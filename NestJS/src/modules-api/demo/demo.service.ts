import { Injectable } from '@nestjs/common';

@Injectable()
export class DemoService {
     query(query: any) {
          return query;
     }

     param(param: any) {
          return param;
     }

     headers(headers: any) {
          return headers;
     }

     body(body: any) {
          return body;
     }
}
