import { Controller, Get } from '@nestjs/common';
import { FeaturesService } from './features.service';
@Controller('api/features')
export class FeaturesController {
  constructor(private featuresService: FeaturesService) {}
  @Get() findAll() { return this.featuresService.findAll(); }
}
