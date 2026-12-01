import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Report, ReportCreate } from 'src/app/core/_models/report';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportFormComponent } from './report-form.component';

describe('ReportFormComponent', () => {
  let component: ReportFormComponent;
  let fixture: ComponentFixture<ReportFormComponent>;
  let emitted: ReportCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportFormComponent],
      providers: provideTestEnvironment(),
    }).compileComponents();

    fixture = TestBed.createComponent(ReportFormComponent);
    component = fixture.componentInstance;
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should require title and text', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Bericht');
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted.length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain(
      'Bitte eine Beschreibung eingeben.',
    );
  });

  it('should emit images as a list, one per line', async () => {
    typeInto(getByLabel(fixture, 'Titel'), 'Bericht');
    typeInto(getByLabel<HTMLTextAreaElement>(fixture, 'Beschreibung'), 'Text');
    typeInto(
      getByLabel<HTMLTextAreaElement>(fixture, 'Bilder'),
      'a.jpg\n\n b.jpg ',
    );
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0].images).toEqual(['a.jpg', 'b.jpg']);
  });

  it('should show the images of an existing report', () => {
    fixture.componentRef.setInput('inputValue', {
      id: 'r1',
      title: 'Bericht',
      text: 'Text',
      date: new Date().toISOString(),
      images: ['a.jpg', 'b.jpg'],
    } as Report);
    fixture.detectChanges();

    expect(getByLabel<HTMLTextAreaElement>(fixture, 'Bilder').value).toBe(
      'a.jpg\nb.jpg',
    );
  });
});
