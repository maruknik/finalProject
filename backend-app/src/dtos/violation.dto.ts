import {IsString, IsNotEmpty, IsOptional, IsNumber, IsLatitude, IsLongitude, IsArray, ValidateNested} from "class-validator";
import {Type} from "class-transformer";

export class CreateViolationDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsNotEmpty()
    photoUrl: string;

    @IsNumber()
    @IsOptional()
    @IsLatitude()
    latitude?: number;

    @IsNumber()
    @IsOptional()
    @IsLongitude()
    longitude?: number;
}

export class UpdateViolationDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    photoUrl?: string;

    @IsNumber()
    @IsOptional()
    @IsLatitude()
    latitude?: number;

    @IsNumber()
    @IsOptional()
    @IsLongitude()
    longitude?: number;
}

export class ViolationResponseDto {
    id: string;
    title: string;
    description?: string;
    photoUrl: string;
    latitude?: number;
    longitude?: number;
    createdAt: Date;
    updatedAt: Date;
}
