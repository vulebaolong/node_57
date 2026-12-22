import { BadGatewayException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserRepository } from '../../repositories/user.repository.js';
import { AuthUser } from '../../common/decorator/user.decorator.js';
import fs from 'fs';
import path from 'path';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';
import { CLOUDINARY_API_KEY, CLOUDINARY_SECRET } from '../../common/constant/app.constant.js';
import { FindAllUserDto } from './dto/find-all-user.dto.js';

// https://cloudinary.com/documentation/node_quickstart#configure_cloudinary
cloudinary.config({
     cloud_name: 'vulebaolong',
     api_key: CLOUDINARY_API_KEY,
     api_secret: CLOUDINARY_SECRET,
});

@Injectable()
export class UserService {
     constructor(private readonly userRepository: UserRepository) {}

     onlyOneAvatar(avatar: string | null) {
          if (avatar) {
               const oldFilePath = path.join('images', avatar);
               if (fs.existsSync(oldFilePath)) fs.unlinkSync(oldFilePath);
               console.log({ avatar });
               cloudinary.uploader.destroy(avatar);
          }
     }

     async uploadAvatarLocal(file: Express.Multer.File, user: AuthUser) {
          await this.userRepository.updateUserById(user.id, { avatar: file.filename });

          // nếu có hình cũ, thì xoá
          // vì mỗi người chỉ có 1 avatar
          this.onlyOneAvatar(user.avatar);

          return true;
     }

     async uploadAvatarCloud(file: Express.Multer.File, user: AuthUser) {
          // https://cloudinary.com/documentation/node_image_and_video_upload#the_code_upload_stream_code_method
          const byteArrayBuffer = file.buffer;
          const uploadResult = await new Promise<UploadApiResponse>((resolve, reject) => {
               cloudinary.uploader
                    .upload_stream({ folder: 'images' }, (error, uploadResult) => {
                         if (error) {
                              return reject(error);
                         }

                         if (!uploadResult) {
                              throw new BadGatewayException('Cloudinary không trả kết quả upload');
                         }

                         return resolve(uploadResult);
                    })
                    .end(byteArrayBuffer);
          });

          await this.userRepository.updateUserById(user.id, { avatar: uploadResult.public_id });

          this.onlyOneAvatar(user.avatar);

          return true;
     }

     create(createUserDto: CreateUserDto) {
          return 'This action adds a new user';
     }

     async findAll(findAllUserDto: FindAllUserDto) {
          const { page, pageSize, id, email } = findAllUserDto;

          const offset = (page - 1) * pageSize;

          const data = await this.userRepository.getList({ offset: offset, limit: pageSize, id, email });

          const totalItem = await this.userRepository.count({ id, email });

          return {
               page: page,
               pageSize: pageSize,
               totalPage: Math.ceil(totalItem / pageSize),
               totalItem: totalItem,
               items: data,
          };
     }

     async findOne(id: number) {
          return await this.userRepository.getUserById(id);
     }

     update(id: number, updateUserDto: UpdateUserDto) {
          return `This action updates a #${id} user`;
     }

     remove(id: number) {
          return `This action removes a #${id} user`;
     }
}
