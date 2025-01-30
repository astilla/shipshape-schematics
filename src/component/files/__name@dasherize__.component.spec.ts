import { ComponentFixture, TestBed } from '@angular/core/testing';

import { describeComponent } from '®test-utils/jasmine-utils';

import { BarComponent } from './bar.component';
import { BarComponentPageObject } from './bar.component.spec.po';
import { BarModule } from './bar.module';

type BarComponentSetup = {
  component: BarComponent;
  fixture: ComponentFixture<BarComponent>;
  page: BarComponentPageObject;
};

const setup = async (): Promise<BarComponentSetup> => {
  const module = TestBed.configureTestingModule({
    declarations: [BarComponent],
    imports: [BarModule],
    providers: [BarComponent],
  });

  await module.compileComponents();

  const fixture = TestBed.createComponent(BarComponent);
  const component = fixture.componentInstance;
  const page = new BarComponentPageObject(fixture.debugElement);

  component.ngOnInit();

  fixture.detectChanges();

  return {
    component,
    fixture,
    page,
  };
};

describeComponent('Bar', () => {
  describe('When...', () => {
    it('should create the component', async () => {
      const { page } = await setup();

      expect(page.component).toBeTruthy();
    });
  });
});
