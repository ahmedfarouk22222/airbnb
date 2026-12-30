import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsInt,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class UnitAvailabilityDto {
  @ApiProperty({ example: '2027-01-01' })
  @Type(() => Date)
  @IsDate()
  from: Date;
  @ApiProperty({ example: '2027-01-31' })
  @Type(() => Date)
  @IsDate()
  to: Date;
}

export class CreateUnitDto {
  @ApiProperty({ example: 'Sea view apartment' })
  @IsString()
  @IsNotEmpty()
  title: string;
  @ApiProperty({ example: 'Two bedroom apartment close to the beach' })
  @IsString()
  @IsNotEmpty()
  description: string;
  @ApiProperty({ example: '12 Corniche Street' })
  @IsString()
  @IsNotEmpty()
  address: string;
  @ApiPropertyOptional({
    type: [String],
    example: ['https://example.com/photo.jpg'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  photos?: string[];
  @ApiProperty({ example: 100, minimum: 0 })
  @IsNumber()
  @Min(0)
  costPerDay: number;
  @ApiPropertyOptional({ type: [UnitAvailabilityDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UnitAvailabilityDto)
  availability?: UnitAvailabilityDto[];
  @ApiProperty({ example: '665f1c2e8b3e4a0012345678' })
  @IsMongoId()
  countryId: string;
  @ApiProperty({ example: '665f1c2e8b3e4a0012345679' })
  @IsMongoId()
  cityId: string;
  @ApiProperty({ example: '665f1c2e8b3e4a001234567a' })
  @IsMongoId()
  unitCategoryId: string;
  @ApiProperty({ example: 2, minimum: 1 })
  @IsInt()
  @Min(1)
  roomsCount: number;
  @ApiProperty({ example: 2, minimum: 1 })
  @IsInt()
  @Min(1)
  adultCount: number;
  @ApiPropertyOptional({ example: 1, minimum: 0, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  kidsCount?: number;
  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  hasInternetService?: boolean;
  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  hasKitchen?: boolean;
  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  hasPrivateGarage?: boolean;
  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
