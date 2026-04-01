import { Controller, Get, Param, Query } from '@nestjs/common';
import { ModelsService } from './models.service';

@Controller('api/models')
export class ModelsController {
  constructor(private modelsService: ModelsService) {}

  @Get('featured')
  findFeatured() {
    return this.modelsService.findFeatured();
  }

  @Get()
  findAll(
    @Query('lab') lab?: string,
    @Query('category') category?: string,
    @Query('search') search?: string,
    @Query('badge') badge?: string,
  ) {
    return this.modelsService.findAll({ lab, category, search, badge });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.modelsService.findOne(id);
  }
}
