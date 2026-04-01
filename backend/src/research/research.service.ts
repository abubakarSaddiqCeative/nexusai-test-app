import { Injectable } from '@nestjs/common';
import researchData from '../data/research.json';
@Injectable()
export class ResearchService {
  findAll() { return researchData; }
  findOne(id: string) { return (researchData as any[]).find((r) => r.id === id) ?? null; }
}
