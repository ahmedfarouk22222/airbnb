import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schemas/countru-schema.js';
import { Model } from 'mongoose';
import { UpdateCountryDto } from '../dtos/update-country-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
@Injectable()
export class UpdateCountryUseCase {
  constructor(
    @InjectModel(Country.name)
    private contryModel: Model<Country>,
  ) {}
  async execute(
    id: string,
    body: UpdateCountryDto,
  ): Promise<ResponseCountryDto> {
    if (body.name) {
      const existingCountryName = await this.contryModel.findOne({
        _id: { $ne: id },
        name: body.name,
        isDeleted: false,
      });
      if (existingCountryName) {
        throw new BadRequestException('Name already Existing');
      }
    }
    const updatedCountry = await this.contryModel
      .findOneAndUpdate({ _id: id, isDeleted: false }, body, {
        returnDocument: 'after',
      })
      .lean();
    if (!updatedCountry) {
      throw new NotFoundException('Country not found');
    }
    return plainToInstance(ResponseCountryDto, updatedCountry);
  }
}
