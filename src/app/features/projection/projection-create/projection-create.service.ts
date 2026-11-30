import { Injectable } from '@angular/core';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionService } from '../projection.service';

@Injectable()
export class ProjectionCreateFacadeService {
  constructor(private readonly common: ProjectionService) {}

  create(projection: ProjectionCreate): void {
    this.common.create(projection);
  }
}
