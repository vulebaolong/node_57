import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, BadRequestException, Query } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes } from '@nestjs/swagger';

import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';
import { diskStorage } from 'multer';
import { User } from '../../common/decorator/user.decorator.js';
import type { AuthUser } from '../../common/decorator/user.decorator.js';
import { FindAllUserDto } from './dto/find-all-user.dto.js';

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
     uploadAvatarLocal(@UploadedFile() file: Express.Multer.File, @User() user: AuthUser) {
          if (!file) throw new BadRequestException('Không có file hình');
          return this.userService.uploadAvatarLocal(file, user);
     }

     @Post('avatar-cloud')
     @UseInterceptors(FileInterceptor('avatar'))
     @ApiConsumes('multipart/form-data')
     uploadAvatarCloud(@UploadedFile() file: Express.Multer.File, @User() user: AuthUser) {
          if (!file) throw new BadRequestException('Không có file hình');
          return this.userService.uploadAvatarCloud(file, user);
     }

     @Post()
     create(@Body() createUserDto: CreateUserDto) {
          return this.userService.create(createUserDto);
     }

     @Get()
     findAll(@Query() findAllUserDto: FindAllUserDto) {
          return this.userService.findAll(findAllUserDto);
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
