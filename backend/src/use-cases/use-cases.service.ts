import { Injectable } from '@nestjs/common';
import useCasesData from '../data/use-cases.json';
@Injectable()
export class UseCasesService {
  findAll() { return useCasesData; }
}
