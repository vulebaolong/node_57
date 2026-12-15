import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes } from '@nestjs/swagger';

import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { diskStorage } from 'multer';


const uploadLocalDisk = {
     storage: diskStorage({
          destination: 'images',
          filename: (req, file, cb) => {
               cb(null, `local-${randomUUID()}${extname(file.originalname)}`);
          },
     }),
     limits: { fileSize: 1024 * 1024 * 1024 }, // 1 GB
};

@Controller('user')
export class UserController {
     constructor(private readonly userService: UserService) {}

     @Post('avatar-local')
     @UseInterceptors(FileInterceptor('avatar', uploadLocalDisk))
     @ApiConsumes('multipart/form-data')
     uploadAvatarLocal(@UploadedFile() file: Express.Multer.File) {
          console.log({ file });
          return this.userService.uploadAvatarLocal();
     }

     @Post('avatar-cloud')
     @UseInterceptors(FileInterceptor('avatar'))
     @ApiConsumes('multipart/form-data')
     uploadAvatarCloud(@UploadedFile() file: any) {
          console.log({ file });
          return this.userService.uploadAvatarCloud();
     }

     @Post()
     create(@Body() createUserDto: CreateUserDto) {
          return this.userService.create(createUserDto);
     }

     @Get()
     findAll() {
          return this.userService.findAll();
     }

     @Get(':id')
     findOne(@Param('id') id: string) {
          return this.userService.findOne(+id);
     }

     @Patch(':id')
     update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
          return this.userService.update(+id, updateUserDto);
     }

     @Delete(':id')
     remove(@Param('id') id: string) {
          return this.userService.remove(+id);
     }
}
