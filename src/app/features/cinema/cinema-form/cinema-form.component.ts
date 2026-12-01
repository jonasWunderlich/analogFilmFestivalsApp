import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import {
  form,
  FormField,
  FormRoot,
  readonly,
  required,
} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { Cinema, CinemaCreate } from 'src/app/core/_models/cinema';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { PositionstackService } from 'src/app/core/services/positionstack.service';
import { postcode } from 'src/app/core/validators/postcode.validator';
import { FORM_CONTROLS } from 'src/app/shared/form';

const CINEMA_DEFAULTS: Required<CinemaCreate> = {
  title: '',
  text: '',
  latitude: 0,
  longitude: 0,
  street: '',
  postcode: '',
  city: '',
  mail: '',
  phone: '',
  linkHomepage: '',
  linkProgram: '',
  linkOpeningHours: '',
};

@Component({
  selector: 'app-cinema-form',
  templateUrl: './cinema-form.component.html',
  styleUrls: ['./cinema-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
  providers: [PositionstackService],
})
export class CinemaFormComponent extends GenericContentFormComponent<
  Cinema,
  CinemaCreate
> {
  private readonly ps = inject(PositionstackService);

  protected readonly model = this.createModel(CINEMA_DEFAULTS);

  protected readonly cinemaForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Titel eingeben.' });
      required(path.latitude);
      required(path.longitude);
      readonly(path.latitude);
      readonly(path.longitude);
      postcode(path.postcode);
    },
    {
      submission: {
        action: async (field) => {
          this.submitEvent.emit(field().value());
        },
      },
    },
  );

  /** The address part of the form; a change triggers a geocoding lookup. */
  private readonly address = computed(() => ({
    street: this.cinemaForm.street().value(),
    postcode: this.cinemaForm.postcode().value(),
    city: this.cinemaForm.city().value(),
  }));

  constructor() {
    super();
    toObservable(this.address)
      .pipe(
        filter((a) => !!a.postcode && !!a.city && !!a.street),
        debounceTime(1000),
        distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
        switchMap((a) => this.ps.getCoordinates(a.postcode, a.street, a.city)),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((result) => {
        const position = result?.data?.[0];
        if (!position) return;
        this.model.update((m) => ({
          ...m,
          latitude: position.latitude,
          longitude: position.longitude,
        }));
        // TODO: find a way to update the map with entered coordinates
      });
  }
}
