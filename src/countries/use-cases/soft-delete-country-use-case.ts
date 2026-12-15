import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Country } from '../schemas/countru-schema.js';
import { NotFoundException } from '../../common/error-handling/custom-exceptions/not-found-exception.js';

export class SoftDeleteUseCase {
  constructor(
    @InjectModel(Country.name)
    private contryModel: Model<Country>,
  ) {}

  async execute(id: string): Promise<void> {
    const existingcountry = await this.contryModel.findOne({
      _id: id,
      isDeleted: false,
    });
    if (!existingcountry) {
      throw new NotFoundException('Country not found');
    }
    await this.contryModel.findByIdAndUpdate(id, {
      isDeleted: true,
      deletedAt: new Date(),
    });
  }
}
