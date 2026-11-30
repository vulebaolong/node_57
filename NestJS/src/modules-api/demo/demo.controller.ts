import { Body, Controller, Get, Headers, Param, Patch, Post, Query } from '@nestjs/common';
import { DemoService } from './demo.service.js';

@Controller('demo')
export class DemoController {
     constructor(private readonly demoService: DemoService) {}

     @Get('query')
     query(@Query() query: any) {
          return this.demoService.query(query);
     }

     @Get('param/:id')
     param(@Param('id') param: any) {
          return this.demoService.param(param);
     }

     @Patch('headers')
     headers(@Headers() headers: any) {
          return this.demoService.headers(headers);
     }

     @Post('body')
     body(@Body() body: any) {
          return this.demoService.body(body);
     }
}
