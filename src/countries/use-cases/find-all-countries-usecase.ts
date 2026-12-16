import { InjectModel } from '@nestjs/mongoose';
import { Country } from '../schemas/countru-schema.js';
import { Model, QueryFilter } from 'mongoose';
import { ResponseCountryDto } from '../dtos/response-country-dto.js';
import { plainToInstance } from 'class-transformer';
import { Injectable } from '@nestjs/common';
@Injectable()
export class FindAllCountriesUseCase {
  constructor(
    @InjectModel(Country.name)
    private contryModel: Model<Country>,
  ) {}
  async execute(): Promise<ResponseCountryDto[]> {
    const matchQuery: QueryFilter<Country> = { isDeleted: false };
    const countries = await this.contryModel.find(matchQuery).lean();
    return plainToInstance(ResponseCountryDto, countries);
  }
}
