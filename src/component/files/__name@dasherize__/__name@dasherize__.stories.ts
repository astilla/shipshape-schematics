import { moduleMetadata, storiesOf } from '@storybook/angular';

import { <%= classify(name) %>Module } from './<%= dasherize(name) %>.module';

const template = `<rl-<%= dasherize(name) %>></rl-<%= dasherize(name) %>>`;

storiesOf('<%= classify(name) %>', module)
  .addDecorator(
    moduleMetadata({
      imports: [<%= classify(name) %>Module],
    }),
  )
  .add('default view', () => ({
    template,
    props: {},
  }));
