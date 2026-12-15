import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schemas/countru-schema.js';
import { Model } from 'mongoose';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
@Injectable()
export class FindCountryByIdUseCase {
  constructor(
    @InjectModel(Country.name)
    private contryModel: Model<Country>,
  ) {}
  async execute(id: string): Promise<ResponseCountryDto> {
    const country = await this.contryModel.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!country) {
      throw new NotFoundException('Country not found');
    }
    return plainToInstance(ResponseCountryDto, country.toObject());
  }
}
