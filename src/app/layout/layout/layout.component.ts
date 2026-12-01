import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { GeoMapComponent } from '../../shared/ui/geo-map/geo-map.component';
import { LayoutService } from './layout.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [LayoutService],
  imports: [GeoMapComponent, PushPipe],
})
export class LayoutComponent {
  service = inject(LayoutService);
  $selectedGeoData = this.service.$selectedGeoData;
}
