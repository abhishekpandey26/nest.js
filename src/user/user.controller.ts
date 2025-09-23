import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './DTO/user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // create user
  @Post('/')
   createTodo(@Body() userDTO: CreateUserDto) {
    return this.userService.createTodo(userDTO);
  }

  // get user by id
  
  @Get('/:id')
  getById(@Param('id') id:string){
    return this.userService.getById(id);
  }
  // get all users
  @Get('/')
  getUsers(){
    return this.userService.getUsers();
  }
// update user
  @Patch('/:id')
  updateUser(@Param('id') id:string,@Body() userDTO:CreateUserDto){
    return this.userService.updateUser(id,userDTO)
  }

  @Delete('/:id')
    deleteUser(@Param('id') id:string){
        return this.userService.deleteUser(id);
     }
}
