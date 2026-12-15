import { addons, types } from 'storybook/manager-api';
import { configurePanelVisibility } from './panel-visibility.mjs';
import theme from './theme';

addons.register('undp/panel-visibility', (api) => {
  configurePanelVisibility(addons, types.PANEL, api);
});

addons.setConfig({
  sidebar: {
    showRoots: false,
  },
  theme: theme,
});
