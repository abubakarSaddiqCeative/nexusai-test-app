import { Injectable } from '@nestjs/common';
import labsData from '../data/labs.json';

@Injectable()
export class LabsService {
  findAll() { return labsData; }
  findOne(id: string) { return (labsData as any[]).find((l) => l.id === id) ?? null; }
}
