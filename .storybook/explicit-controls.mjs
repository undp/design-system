import { filterArgTypes } from 'storybook/preview-api';

/**
 * Limit the Controls panel to explicitly configured controls.
 * @param {object} context Storybook's argTypes enhancer context.
 * @returns {object} The unchanged argTypes.
 */
export function explicitControls({ argTypes, parameters }) {
  const controls = parameters.controls || {};
  const filteredArgTypes = filterArgTypes(argTypes, controls.include, controls.exclude);

  parameters.controls = {
    ...controls,
    ...(!parameters.__isArgsStory && { disable: true }),
    include: Object.entries(filteredArgTypes)
      .filter(([, argType]) => argType.control && !argType.control.disable)
      .map(([key, argType]) => argType.name || key),
  };

  return argTypes;
}
