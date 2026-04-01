import { Injectable } from '@nestjs/common';
import featuresData from '../data/features.json';
@Injectable()
export class FeaturesService {
  findAll() { return featuresData; }
}
