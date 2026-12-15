/**
 * Configure visibility of the installed Storybook addon panels.
 * @param {object} addons Storybook's addon registry.
 * @param {string} panelType Storybook's panel addon type.
 * @param {object} api Storybook's manager API.
 * @returns {void}
 */
export function configurePanelVisibility(addons, panelType, api) {
  const panels = api.getElements(panelType);

  ['storybook/a11y/panel', 'storybook/docs/panel'].forEach((id) => {
    if (panels[id]) addons.add(id, { ...panels[id], disabled: true });
  });

  const interactionsId = 'storybook/interactions/panel';
  const interactions = panels[interactionsId];
  if (interactions) {
    addons.add(interactionsId, {
      ...interactions,
      disabled: (parameters) => (
        (typeof interactions.disabled === 'function'
          ? interactions.disabled(parameters)
          : interactions.disabled === true)
        || !api.getCurrentStoryData()?.tags?.includes('play-fn')
      ),
    });
  }
}
