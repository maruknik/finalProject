import {IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, Length} from "class-validator";

export class UserResponseDto {
    id!: string;
    name!: string;
    email!: string;
}