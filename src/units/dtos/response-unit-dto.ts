import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { UnitAvailabilityDto } from './create-unit-dto.js';

// Only fields marked with @Expose are returned, so isDeleted and deletedAt
// never reach the client.
@Exclude()
export class ResponseUnitDto {
  @ApiProperty({ example: '665f1c2e8b3e4a0012345677' })
  @Expose()
  _id: string;
  @ApiProperty({ example: 'Sea view apartment' })
  @Expose()
  title: string;
  @ApiProperty({ example: 'Two bedroom apartment close to the beach' })
  @Expose()
  description: string;
  @ApiProperty({ example: '12 Corniche Street' })
  @Expose()
  address: string;
  @ApiProperty({
    type: [String],
    example: ['https://example.com/photo.jpg'],
  })
  @Expose()
  photos: string[];
  @ApiProperty({ example: 100 })
  @Expose()
  costPerDay: number;
  @ApiProperty({ type: [UnitAvailabilityDto] })
  @Expose()
  @Type(() => UnitAvailabilityDto)
  availability: UnitAvailabilityDto[];
  @ApiProperty({ example: '665f1c2e8b3e4a0012345678' })
  @Expose()
  country: string;
  @ApiProperty({ example: '665f1c2e8b3e4a0012345679' })
  @Expose()
  city: string;
  @ApiProperty({ example: '665f1c2e8b3e4a001234567a' })
  @Expose()
  unitCategory: string;
  @ApiProperty({ example: '665f1c2e8b3e4a001234567b' })
  @Expose()
  user: string;
  @ApiProperty({ example: 2 })
  @Expose()
  roomsCount: number;
  @ApiProperty({ example: 2 })
  @Expose()
  adultCount: number;
  @ApiProperty({ example: 1 })
  @Expose()
  kidsCount: number;
  @ApiProperty({ example: true })
  @Expose()
  hasInternetService: boolean;
  @ApiProperty({ example: true })
  @Expose()
  hasKitchen: boolean;
  @ApiProperty({ example: false })
  @Expose()
  hasPrivateGarage: boolean;
  @ApiProperty({ example: true })
  @Expose()
  isActive: boolean;
  @ApiProperty()
  @Expose()
  createdAt: Date;
  @ApiProperty()
  @Expose()
  updatedAt: Date;
}
