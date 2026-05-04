import { IsString, IsNotEmpty, IsEmail, IsDate } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  mobile: string;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @Transform(({ value }) => new Date(value))
  @IsDate()
  @IsNotEmpty()
  date_of_birth: Date;
}