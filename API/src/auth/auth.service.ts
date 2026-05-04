import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcryptjs from 'bcryptjs';
import { Request, Response } from 'express';
import { sign, verify } from 'jsonwebtoken';
import { User } from '../user.entity';
import { QueryFailedError, Repository } from 'typeorm';
import { UpdateUserDto } from 'src/users/dto/update-user.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  // REGISTER USER
  // async registerUser(user: User, resp: Response, createUserDto:CreateUserDto)  {
  //   const { name, email, password, mobile, gender, date_of_birth } = user;

  //   // check for required fields
  //   if (
  //     !name?.trim() ||
  //     !email?.trim() ||
  //     !password.trim() ||
  //     !mobile.trim() ||
  //     !gender.trim() ||
  //     !date_of_birth
  //   ) {
  //     return resp
  //       .status(500)
  //       .send({ message: 'Not all required fields have been filled in.' });
  //   }
  //   try {
  //     const user = await this.userRepository.save({
  //       name,
  //       email,
  //       password: await bcryptjs.hash(password, 12),
  //       mobile,
  //       gender,
  //       date_of_birth,
  //     });
  //     // console.log(user);
  //     return resp.status(200).send(user);
  //   } catch (error) {
  //     console.error(error);
  //     if (error instanceof QueryFailedError) {
  //       //@ts-ignore
  //       if (error.code === '23505') {
  //         //@ts-ignore
  //         console.error(`Unique constraint ${error.constraint} failed`);
  //         return resp
  //           .status(500)
  //           .send({ message: 'There is already a user with this email.' });
  //       }
  //     }
  //     return resp.status(500).send({ message: error });
  //   }
  // }

  async registerUser(createUserDto: CreateUserDto, resp: Response) {
    const { name, email, password, mobile, gender, date_of_birth } =
      createUserDto;

    // Email validation using regex
    const emailRegex = /^[A-Za-z][^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return resp.status(400).send({ message: 'Invalid email format.' });
    }

    // Check for required fields
    if (
      !name?.trim() ||
      !email?.trim() ||
      !password?.trim() ||
      !mobile?.trim() ||
      !gender?.trim() ||
      !date_of_birth
    ) {
      return resp
        .status(500)
        .send({ message: 'Not all required fields have been filled in.' });
    }
    try {
      const user = await this.userRepository.save({
        name,
        email,
        password: await bcryptjs.hash(password, 12),
        mobile,
        gender,
        date_of_birth,
      });

      return resp.status(200).send(user);
    } catch (error) {
      console.error(error);
      if (error instanceof QueryFailedError) {
        //@ts-ignore
        if (error.code === '23505') {
          //@ts-ignore
          console.error(`Unique constraint ${error.constraint} failed`);
          return resp
            .status(500)
            .send({ message: 'There is already a user with this email.' });
        }
      }
      return resp.status(500).send({ message: error });
    }
  }

  // LOGIN USER
  async loginUser(user: User, resp: Response) {
    const { email, password } = user;
    // check for required fields
    if (!email?.trim() || !password?.trim()) {
      return resp
        .status(500)
        .send({ message: 'Not all required fields have been filled in.' });
    }

    const userDB = await this.userRepository.findOne({ where: { email } });
    // user not found or wrong password
    if (!userDB || !(await bcryptjs.compare(password, userDB.password))) {
      return resp.status(500).send({ message: 'Invalid Credentials.' });
    }
    const accessToken = sign({ id: userDB.id }, 'access_secret', {
      expiresIn: 60 * 60,
    });
    const refreshToken = sign({ id: userDB.id }, 'refresh_secret', {
      expiresIn: 24 * 60 * 60,
    });
    resp.cookie('accessToken', accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    resp.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    resp.status(200).send({ message: 'Login success.', accessToken, user });
  }

  // AUTH USER
  async authUser(req: Request, resp: Response) {
    try {
      const accessToken = req.cookies['accessToken'];
      const payload: any = verify(accessToken, 'access_secret');
      if (!payload) {
        return resp.status(401).send({ message: 'Unauthenticated.' });
      }
      const user = await this.userRepository.findOne({
        where: { id: payload.id },
      });
      if (!user) {
        return resp.status(401).send({ message: 'Unauthenticated.' });
      }
      return resp.status(200).send(user);
    } catch (error) {
      console.error(error);
      return resp.status(500).send({ message: error });
    }
  }

  async refreshUser(req: Request, resp: Response) {
    try {
      const refreshToken = req.cookies['refreshToken'];
      const payload: any = verify(refreshToken, 'refresh_secret');
      if (!payload) {
        return resp.status(401).send({ message: 'Unauthenticated.' });
      }
      const accessToken = sign({ id: payload.id }, 'access_secret', {
        expiresIn: 60 * 60,
      });
      resp.cookie('accessToken', accessToken, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
      });
      resp.status(200).send({ message: 'refresh success.' });
    } catch (error) {
      console.error(error);
      return resp.status(500).send({ message: error });
    }
  }

  async logoutUser(resp: Response) {
    resp.cookie('accessToken', '', { maxAge: 0 });
    resp.cookie('refreshToken', '', { maxAge: 0 });
    return resp.status(200).send({ message: 'logged out.' });
  }

  // GET ALL USERS
  async getAllUsers(resp: Response) {
    try {
      const users = await this.userRepository.find();
      if (!users.length) {
        return resp.status(404).send({ message: 'No users found.' });
      }
      return resp.status(200).send(users);
    } catch (error) {
      console.error(error);
      return resp.status(500).send({ message: 'Something went wrong.' });
    }
  }

  async deleteUser(id: any) {
    // id = string
    try {
      // const userId = parseInt(id, 10); // Convert string to number
      const user = await this.userRepository.findOne({ where: { id } });
      if (!user) {
        throw new Error('User not found');
      }
      await this.userRepository.delete(id);
      return { message: 'User deleted successfully' };
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  async updateUser(id: any, updateUserDto: UpdateUserDto) {
    await this.userRepository.update(id, updateUserDto);
    return this.userRepository.findOne({ where: { id } });
  }
}
