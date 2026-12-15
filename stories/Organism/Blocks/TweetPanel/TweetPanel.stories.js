import preview from "#.storybook/preview";
import { Canvas } from "@storybook/addon-docs/blocks";
import { TweetPanel } from "./TweetPanel";
import { getCaptionForLocale } from "./TweetPanelUtils";

/**
 * @status deprecated
 */
const meta = preview.meta({
  title: "Components/Twitter panel",
  component: { TweetPanel },
  tags: ["deprecated"],
  parameters: {
    docs: {
      page: () => (
        <>
          <h3>Overview</h3>

          <Canvas of={TweetPanelStory} />
        </>
      ),
    },
  },
});

const Template = (args, { globals: { locale } }) => {
  const content = getCaptionForLocale(locale);
  return (
    <TweetPanel
      data={content.tweetpaneldata}
      headertext={content.headertext}
    ></TweetPanel>
  );
};

export const TweetPanelStory = meta.story({
  render: Template,
  name: "Twitter panel",
});
