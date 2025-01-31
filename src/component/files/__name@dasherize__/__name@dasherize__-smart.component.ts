import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'rl-<%= dasherize(name) %>-smart',
  templateUrl: './<%= dasherize(name) %>-smart.component.html',
  //styleUrls: ['./<%= dasherize(name) %>-smart.component.scss'],
})
export class <%= classify(name) %>SmartComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
