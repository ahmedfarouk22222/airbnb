import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schemas/countru-schema.js';
import { Model } from 'mongoose';
import { CreateCountryDto } from '../dtos/create-country-dto.js';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
@Injectable()
export class CreateCountryUseCase {
  constructor(
    @InjectModel(Country.name)
    private contryModel: Model<Country>,
  ) {}
  async execute(body: CreateCountryDto): Promise<ResponseCountryDto> {
    const existingCountryName = await this.contryModel.findOne({
      name: body.name,
      isDeleted: false,
    });
    if (existingCountryName) {
      throw new BadRequestException('Name already Existing');
    }
    const createdCountry = await this.contryModel.create(body);
    return plainToInstance(ResponseCountryDto, createdCountry.toObject());
  }
}
