import { Injectable } from '@nestjs/common';
import budgetData from '../data/budget-tiers.json';
@Injectable()
export class BudgetService {
  findAll() { return budgetData; }
}
