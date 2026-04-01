import { Controller, Get, Param } from '@nestjs/common';
import { LabsService } from './labs.service';

@Controller('api/labs')
export class LabsController {
  constructor(private labsService: LabsService) {}
  @Get() findAll() { return this.labsService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.labsService.findOne(id); }
}
