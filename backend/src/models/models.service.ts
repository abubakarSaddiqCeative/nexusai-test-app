import { Injectable } from '@nestjs/common';
import modelsData from '../data/models.json';

@Injectable()
export class ModelsService {
  findAll(filters?: { lab?: string; category?: string; search?: string; badge?: string }) {
    let results = [...modelsData] as any[];
    if (filters?.lab) results = results.filter((m) => m.labId === filters.lab);
    if (filters?.category) results = results.filter((m) => m.category === filters.category);
    if (filters?.badge) results = results.filter((m) => m.badge === filters.badge);
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      results = results.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.provider.toLowerCase().includes(q),
      );
    }
    return results;
  }

  findFeatured() {
    return (modelsData as any[]).filter((m) => m.featured);
  }

  findOne(id: string) {
    return (modelsData as any[]).find((m) => m.id === id) ?? null;
  }
}
