import { Controller, Get } from '@nestjs/common';
import { UseCasesService } from './use-cases.service';
@Controller('api/use-cases')
export class UseCasesController {
  constructor(private useCasesService: UseCasesService) {}
  @Get() findAll() { return this.useCasesService.findAll(); }
}
