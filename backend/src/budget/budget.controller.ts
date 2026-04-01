import { Controller, Get } from '@nestjs/common';
import { BudgetService } from './budget.service';
@Controller('api/budget')
export class BudgetController {
  constructor(private budgetService: BudgetService) {}
  @Get() findAll() { return this.budgetService.findAll(); }
}
