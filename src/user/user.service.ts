import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { threadId } from 'worker_threads';
import { Model } from 'mongoose';
import { User, UserDocument, UserSchema } from 'src/schema/user.schema';
import { CreateUserDto } from './DTO/user.dto';
@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private User:Model<UserDocument>){}
        
          async createTodo(user:CreateUserDto):Promise<User>{
      const data =  await this.User.create(user)
            return data;
           }
           async getById(id:string):Promise<User>{
        const user = await this.User.findById({_id:id});
        if(!user){
            throw new Error('User not found');
        }
        return user;
    }
    async getUsers():Promise<User[]>{
        const user= await this.User.find();
        if(!user){
            throw new Error('No user found');
        }
        return user;
    }

    async updateUser(id:string, user:CreateUserDto):Promise<User>{
        const updateUser = await this.User.findByIdAndUpdate({_id:id},user,{new:true});
        if(!updateUser){
            throw new Error('User not found');
        }
        return updateUser;
}

    async deleteUser(id:string){
        const deleteUser = await this.User.findByIdAndDelete({_id:id})
        if(!deleteUser){
            throw new Error('User not found');
        }
        return {};
    }
    }
     

   
