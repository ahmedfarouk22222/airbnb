import { Injectable } from '@nestjs/common';
import { BadRequestException } from '../../common/error-handling/custom-exceptions/bad-request-exception.js';
import { CitiesService } from '../../cities/cities.service.js';
import { CountriesService } from '../../countries/countries.service.js';
import { UnitCategoriesService } from '../../unit-categories/unit-categories.service.js';
import { CreateUnitDto } from '../dtos/create-unit-dto.js';

@Injectable()
export class UnitValidationUseCase {
  constructor(
    private readonly countriesService: CountriesService,
    private readonly citiesService: CitiesService,
    private readonly unitCategoriesService: UnitCategoriesService,
  ) {}
  async execute(
    body: Pick<
      CreateUnitDto,
      'countryId' | 'cityId' | 'unitCategoryId' | 'availability'
    >,
  ): Promise<void> {
    const hasInvalidRange = body.availability?.some(
      ({ from, to }) => from >= to,
    );
    if (hasInvalidRange) {
      throw new BadRequestException(
        'Availability start date must be before end date',
      );
    }
    // each findById throws NotFoundException if the record doesn't exist or is deleted
    const [, city] = await Promise.all([
      this.countriesService.findById(body.countryId),
      this.citiesService.findById(body.cityId),
      this.unitCategoriesService.findById(body.unitCategoryId),
    ]);
    if (city.country.toString() !== body.countryId.toLowerCase()) {
      throw new BadRequestException(
        'City does not belong to the selected country',
      );
    }
  }
}
