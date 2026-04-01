import { Injectable } from '@nestjs/common';
import comparisonData from '../data/comparison.json';
@Injectable()
export class ComparisonService {
  findAll() { return comparisonData; }
}
