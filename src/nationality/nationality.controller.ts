import { Controller } from '@nestjs/common';
import { NationalityService } from './nationality.service';

@Controller('nationality')
export class NationalityController {
  constructor(private nationalityService: NationalityService) {}
}
