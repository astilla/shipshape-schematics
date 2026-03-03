import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { <%= classify(name) %>SmartComponent } from './<%= dasherize(name) %>-smart.component';
import { <%= classify(name) %>Module } from './<%= dasherize(name) %>.module';

@NgModule({
  imports: [CommonModule, <%= classify(name) %>Module],
  declarations: [<%= classify(name) %>SmartComponent],
  exports: [<%= classify(name) %>SmartComponent],
})
export class <%= classify(name) %>SmartModule {}
