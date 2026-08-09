import {
  IsString,
  IsOptional,
  IsEmail,
  IsPhoneNumber,
  IsUrl,
  IsNumber,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  name!: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  price!: number;

  @IsNumber()
  qty!: number;
}
