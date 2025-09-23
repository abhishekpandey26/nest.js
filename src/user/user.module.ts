import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { Mongoose } from 'mongoose';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schema/user.schema';

@Module({
  controllers: [UserController],
  imports:[MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
],
  providers: [UserService]
})
export class UserModule {}
