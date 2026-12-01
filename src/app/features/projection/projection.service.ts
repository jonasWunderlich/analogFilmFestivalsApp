import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import {
  triggerProjectionCreation,
  triggerProjectionRemoval,
  triggerProjectionUpdate,
} from './projection.actions';

@Injectable()
export class ProjectionService {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  create(projection: ProjectionCreate): void {
    this.store.dispatch(triggerProjectionCreation(projection));
    this.router.navigate(['/projection']);
  }

  delete(id: string): void {
    this.store.dispatch(triggerProjectionRemoval(id));
    this.router.navigate(['/projection']);
  }

  update(id: string, projection: ProjectionCreate): void {
    this.store.dispatch(triggerProjectionUpdate(id, projection));
    this.router.navigate(['/projection']);
  }
}
