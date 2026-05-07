import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Nationality } from 'src/schema/nationality.schema';

@Injectable()
export class NationalityService {
  constructor(
    @InjectModel(Nationality.name)
    private nationalityModel: Model<Nationality>,
  ) {}
}
