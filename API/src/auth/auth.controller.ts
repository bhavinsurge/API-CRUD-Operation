import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  Res,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { User } from 'src/user.entity';
import { AuthService } from './auth.service';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // @Post('/register')
  // registerUser(@Body() user: User, @Res() resp: Response) {
  //   return this.authService.registerUser(user, resp);
  // }

  @Post('register')
  async registerUser(@Body() createUserDto: CreateUserDto, @Res() res: Response) {
    return this.authService.registerUser(createUserDto, res);
  }

  @Post('/login')
  loginUser(@Body() user: User, @Res() res: Response) {
    return this.authService.loginUser(user, res);
  }

  @Get('/user')
  authUser(@Req() req: Request, @Res() resp: Response) {
    return this.authService.authUser(req, resp);
  }

  @Post('/refresh')
  refreshUser(@Req() req: Request, @Res() resp: Response) {
    return this.authService.refreshUser(req, resp);
  }

  @Get('/logout')
  logoutUser(@Res() resp: Response) {
    return this.authService.logoutUser(resp);
  }

  @Get('users')
  async getAllUsers(@Res() resp: Response) {
    return this.authService.getAllUsers(resp);
  }

  @Delete('/users/:id')
  async deleteUser(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.authService.deleteUser(id);
      return res.status(200).json({ Message: 'User Deleted Successfully' });
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Put('/users/:id')
  async updateUser(@Param('id') id: any, @Body() updateUserDto: UpdateUserDto) {
    return this.authService.updateUser(id, updateUserDto);
  }
}
