import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { <%= classify(name) %>Component } from './<%= dasherize(name) %>.component';

@NgModule({
  imports: [CommonModule, <%= classify(name) %>Module],
  declarations: [<%= classify(name) %>SmartComponent],
  exports: [<%= classify(name) %>SmartComponent],
})
export class <%= classify(name) %>SmartModule {}
