import { Controller, Get } from '@nestjs/common';
import { ComparisonService } from './comparison.service';
@Controller('api/comparison')
export class ComparisonController {
  constructor(private comparisonService: ComparisonService) {}
  @Get() findAll() { return this.comparisonService.findAll(); }
}
