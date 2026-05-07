import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Stat } from 'src/schema/stat.schema';

@Injectable()
export class StatService {
  constructor(
    @InjectModel(Stat.name)
    private statModel: Model<Stat>,
  ) {}
    
}
