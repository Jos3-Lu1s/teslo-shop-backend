import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    description: 'Product title (unique)',
    nullable: false,
    minLength: 1,
  })
  @IsString()
  @MinLength(1)
  title!: string;

  @ApiProperty({
    description: 'Product price',
    nullable: true,
  })
  @IsNumber()
  @IsPositive()
  @IsOptional()
  price?: number;

  @ApiProperty({
    description: 'Product description',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Product slug (for SEO)',
    nullable: true,
  })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({
    description: 'Product stock',
    nullable: true,
  })
  @IsInt()
  @IsPositive()
  @IsOptional()
  stock?: number;

  @ApiProperty({
    description: 'Product sizes',
    example: ['S', 'M', 'L'],
  })
  @IsString({ each: true })
  @IsArray()
  sizes!: string[];

  @ApiProperty({
    description: 'Product gender',
    enum: ['men', 'woman', 'kid', 'unisex'],
  })
  @IsIn(['men', 'woman', 'kid', 'unisex'])
  gender!: string;

  @ApiProperty({
    description: 'Product tags',
    nullable: true,
  })
  @IsString({ each: true })
  @IsArray()
  @IsOptional()
  tags!: string[];

  @ApiProperty({
    description: 'Product images (URLs)',
    nullable: true,
  })
  @IsString({ each: true })
  @IsOptional()
  @IsArray()
  images!: string[];
}
