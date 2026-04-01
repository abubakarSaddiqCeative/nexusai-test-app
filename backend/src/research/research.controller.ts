import { Controller, Get, Param } from '@nestjs/common';
import { ResearchService } from './research.service';
@Controller('api/research')
export class ResearchController {
  constructor(private researchService: ResearchService) {}
  @Get() findAll() { return this.researchService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.researchService.findOne(id); }
}
