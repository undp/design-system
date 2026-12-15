import assert from 'node:assert/strict';
import test from 'node:test';
import { configurePanelVisibility } from './panel-visibility.mjs';

test('hides accessibility and code panels and retains their other settings', () => {
  const panels = {
    'storybook/a11y/panel': { type: 'panel', title: 'Accessibility' },
    'storybook/docs/panel': { type: 'panel', title: 'Code' },
  };
  const addons = { add: (id, panel) => { panels[id] = panel; } };
  configurePanelVisibility(addons, 'panel', { getElements: () => panels });

  assert.equal(panels['storybook/a11y/panel'].disabled, true);
  assert.equal(panels['storybook/docs/panel'].disabled, true);
  assert.equal(panels['storybook/docs/panel'].title, 'Code');
});

test('shows interactions only for stories with play functions, respecting addon settings', () => {
  let story = { tags: [] };
  const panels = {
    'storybook/interactions/panel': {
      type: 'panel',
      disabled: (parameters) => !!parameters?.interactions?.disable,
    },
  };
  const addons = { add: (id, panel) => { panels[id] = panel; } };
  configurePanelVisibility(addons, 'panel', {
    getElements: () => panels,
    getCurrentStoryData: () => story,
  });

  const { disabled } = panels['storybook/interactions/panel'];
  assert.equal(disabled({}), true);
  story = { tags: ['play-fn'] };
  assert.equal(disabled({}), false);
  assert.equal(disabled({ interactions: { disable: true } }), true);
  story = undefined;
  assert.equal(disabled({}), true);
});
