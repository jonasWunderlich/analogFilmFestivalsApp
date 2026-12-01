import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Projection, ProjectionCreate } from 'src/app/core/_models/projection';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionFormComponent } from './projection-form.component';

describe('ProjectionFormComponent', () => {
  let component: ProjectionFormComponent;
  let fixture: ComponentFixture<ProjectionFormComponent>;
  let emitted: ProjectionCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectionFormComponent],
      providers: provideTestEnvironment(),
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectionFormComponent);
    component = fixture.componentInstance;
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should require a title', async () => {
    await submit(fixture);
    expect(emitted.length).toBe(0);
  });

  it('should emit title, date and checkbox value', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Stalker');
    const date = getByLabel(fixture, 'Datum');
    typeInto(date, '2026-12-24');
    const black = getByLabel(fixture, 'Titel schwärzen');
    black.click();
    fixture.detectChanges();

    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0].title).toBe('Stalker');
    expect(emitted[0].black).toBe(true);
    expect(emitted[0].date).toBe(new Date(2026, 11, 24).toISOString());
  });

  it('should show the date of an existing projection', () => {
    fixture.componentRef.setInput('inputValue', {
      id: 'p1',
      title: 'Stalker',
      text: '',
      date: new Date(2026, 0, 5).toISOString(),
    } as Projection);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Datum').value).toBe('2026-01-05');
  });
});
