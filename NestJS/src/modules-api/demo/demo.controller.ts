import { Body, Controller, Get, Headers, Param, Patch, Post, Query } from '@nestjs/common';
import { DemoService } from './demo.service.js';
import { ApiHeaders, ApiParam, ApiProperty, ApiQuery } from '@nestjs/swagger';

@Controller('demo')
export class DemoController {
     constructor(private readonly demoService: DemoService) {}

     @Get('query')
     @ApiQuery({
          name: 'query',
          type: String,
          required: true,
          description: 'query của đối tượng',
          example: 'okokokok',
     })
     query(@Query() query: any) {
          return this.demoService.query(query);
     }

     @Get('param/:id')
     @ApiParam({
          name: 'id',
          type: String,
          required: true,
          description: 'ID của đối tượng',
          example: '1',
     })
     param(
          @Param('id')
          param: any,
     ) {
          return this.demoService.param(param);
     }

     @Patch('headers')
     @ApiHeaders([])
     headers(@Headers() headers: any) {
          return this.demoService.headers(headers);
     }

     @Post('body')
     body(@Body() body: any) {
          return this.demoService.body(body);
     }
}
