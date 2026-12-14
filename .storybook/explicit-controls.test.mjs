import assert from 'node:assert/strict';
import test from 'node:test';
import { explicitControls } from './explicit-controls.mjs';

test('includes only explicitly enabled controls and preserves display names', () => {
  const argTypes = {
    theme: { name: 'Color theme', control: { type: 'inline-radio' } },
    size: { control: 'select' },
    hidden: { control: { disable: true } },
    disabled: { control: false },
    metadata: { description: 'Not a control' },
  };
  const parameters = { __isArgsStory: true, controls: { matchers: { color: /color$/i } } };

  assert.equal(explicitControls({ argTypes, parameters }), argTypes);
  assert.deepEqual(parameters.controls.include, ['Color theme', 'size']);
  assert.ok(parameters.controls.matchers.color.test('color'));
});

test('respects existing filters and does not mutate shared controls', () => {
  const sharedControls = { include: /theme|size/i, exclude: ['size'] };
  const parameters = { __isArgsStory: true, controls: sharedControls };
  const argTypes = {
    theme: { name: 'Color theme', control: 'select' },
    size: { control: 'select' },
    label: { control: 'text' },
  };

  explicitControls({ argTypes, parameters });
  assert.deepEqual(parameters.controls.include, ['Color theme']);
  assert.deepEqual(sharedControls, { include: /theme|size/i, exclude: ['size'] });
});

test('exposes no controls when none are explicitly defined', () => {
  const parameters = { __isArgsStory: true };
  explicitControls({ argTypes: {}, parameters });
  assert.deepEqual(parameters.controls.include, []);
});

test('disables the panel for stories that cannot accept controls', () => {
  const parameters = { __isArgsStory: false };
  explicitControls({ argTypes: {}, parameters });
  assert.equal(parameters.controls.disable, true);
});
