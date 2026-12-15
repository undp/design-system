import { filterArgTypes } from 'storybook/preview-api';

/**
 * Limit the Controls panel to explicitly configured controls.
 * @param {object} context Storybook's argTypes enhancer context.
 * @returns {object} The unchanged argTypes.
 */
export function explicitControls({ argTypes, parameters }) {
  const controls = parameters.controls || {};
  const filteredArgTypes = filterArgTypes(argTypes, controls.include, controls.exclude);
  const includedControls = Object.entries(filteredArgTypes)
    .filter(([, argType]) => argType.control && !argType.control.disable && !argType.table?.disable)
    .map(([key, argType]) => argType.name || key);

  parameters.controls = {
    ...controls,
    ...((!parameters.__isArgsStory || includedControls.length === 0) && { disable: true }),
    include: includedControls,
  };

  return argTypes;
}
