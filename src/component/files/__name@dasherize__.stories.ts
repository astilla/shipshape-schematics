import { moduleMetadata, storiesOf } from '@storybook/angular';

import { BarModule } from './bar.module';

const template = `<rl-bar></rl-bar>`;

storiesOf('Bar', module)
  .addDecorator(
    moduleMetadata({
      imports: [BarModule],
    }),
  )
  .add('default view', () => ({
    template,
    props: {},
  }));
