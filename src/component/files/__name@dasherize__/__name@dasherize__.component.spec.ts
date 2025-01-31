import { ComponentFixture, TestBed } from '@angular/core/testing';

import { describeComponent } from '®test-utils/jasmine-utils';

import { <%= classify(name) %>Component } from './<%= dasherize(name) %>.component';
import { <%= classify(name) %>ComponentPageObject } from './<%= dasherize(name) %>.component.spec.po';
import { <%= classify(name) %>Module } from './<%= dasherize(name) %>.module';

type <%= classify(name) %>ComponentSetup = {
  component: <%= classify(name) %>Component;
  fixture: ComponentFixture<<%= classify(name) %>Component>;
  page: <%= classify(name) %>ComponentPageObject;
};

const setup = async (): Promise<<%= classify(name) %>ComponentSetup> => {
  const module = TestBed.configureTestingModule({
    declarations: [<%= classify(name) %>Component],
    imports: [<%= classify(name) %>Module],
    providers: [<%= classify(name) %>Component],
  });

  await module.compileComponents();

  const fixture = TestBed.createComponent(<%= classify(name) %>Component);
  const component = fixture.componentInstance;
  const page = new <%= classify(name) %>ComponentPageObject(fixture.debugElement);

  component.ngOnInit();

  fixture.detectChanges();

  return {
    component,
    fixture,
    page,
  };
};

describeComponent('<%= classify(name) %>', () => {
  describe('When...', () => {
    it('should create the component', async () => {
      const { page } = await setup();

      expect(page.component).toBeTruthy();
    });
  });
});
