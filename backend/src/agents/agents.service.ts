import { Injectable } from '@nestjs/common';
import agentsData from '../data/agents.json';
@Injectable()
export class AgentsService {
  findAll() { return agentsData; }
  findOne(id: string) { return (agentsData as any[]).find((a) => a.id === id) ?? null; }
}
