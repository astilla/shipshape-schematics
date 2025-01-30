import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

export class BarComponentPageObject {
  constructor(private debugElement: DebugElement) {}

  get component(): DebugElement | null {
    return this.debugElement.query(By.css('.c-bar'));
  }
}
