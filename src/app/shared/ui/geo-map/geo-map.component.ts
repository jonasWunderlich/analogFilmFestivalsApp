import {
  ChangeDetectionStrategy,
  Component,
  Input,
  inject,
} from '@angular/core';
import { Map } from 'ol';
import { GeoMapService } from './geo-map.service';
import {
  GeometryObject,
  buildVectorLayer,
  createFeatureList,
  extractCoordinates,
} from './geo-mapping.helper';
import { centerView } from './geo.interaction.utilities';

@Component({
  selector: 'app-geo-map',
  templateUrl: './geo-map.component.html',
  styleUrls: ['./geo-map.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [GeoMapService],
  standalone: true,
})
export class GeoMapComponent {
  private readonly geoMapService = inject(GeoMapService);

  map?: Map;

  @Input()
  set geoArray(arr: GeometryObject[] | undefined) {
    if (arr) {
      const featureList = createFeatureList(arr, 'cinema');
      const coordinates = extractCoordinates(arr);
      const layer = buildVectorLayer(featureList);
      if (!this.map) {
        this.map = this.geoMapService.buildMultiFeatureMap(
          layer,
          coordinates,
          'ol-map',
        );
      } else {
        this.map.getLayers().setAt(1, layer);
        centerView(this.map, coordinates);
      }
    }
  }
}
