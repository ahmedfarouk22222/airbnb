import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId } from 'class-validator';

export class FindUnitByIdDto {
  @ApiProperty({ example: '665f1c2e8b3e4a0012345677' })
  @IsMongoId()
  id: string;
}
