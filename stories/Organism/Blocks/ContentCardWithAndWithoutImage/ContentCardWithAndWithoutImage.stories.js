import preview from "#.storybook/preview";
import { Canvas } from "@storybook/addon-docs/blocks";
import { ContentCardWithAndWithoutImage } from "./ContentCardWithAndWithoutImage";
import { getCaptionForLocale } from "./ContentCardWithAndWithoutImageUtils";

const meta = preview.meta({
  title: "Patterns/Card grids/Content cards with and without image",
  argTypes: {
    Emphasize: {
      control: "boolean",
    },
    Hovercolors: {
      options: ["global", "yellow", "red", "green", "blue"],
      control: { type: "inline-radio" },
    },
  },
  args: {
    Emphasize: false,
    Hovercolors: "global",
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <h1>Content Card With and Without Image</h1>
          <p>This is just a collection of the following components:</p>
          <ul>
            <li>
              <a href="/docs/components-ui-components-cards-content-card-with-image--with-image">
                Content card
              </a>
            </li>
            <li>
              <a href="/docs/components-ui-components-cards-content-card-without-image--without-emphasize">
                Content card without Emphasize
              </a>
            </li>
            <li>
              <a href="/story/components-ui-components-cards-content-card-without-image--with-emphasize">
                Content card with Emphasize
              </a>
            </li>
          </ul>

          <Canvas of={ContentCardWithAndWithoutImageStory} />

          <hr />

          <h3>Usage</h3>
          <ul>
            <li>Copy the HTML from the canvas</li>
            <li>
              Include the CSS and JS resource defined in the{" "}
              <em>Content card</em>
            </li>
          </ul>
        </>
      ),
    },
  },
});

const Template = (args, { globals: { locale } }) => {
  const caption = getCaptionForLocale(locale);
  return (
    <ContentCardWithAndWithoutImage
      data={caption.contentdata}
      storyBtn={caption.storyBtn}
      dataViewport="false"
      {...args}
    ></ContentCardWithAndWithoutImage>
  );
};

export const ContentCardWithAndWithoutImageStory = meta.story({
  render: Template,
  name: "Content cards with and without image",
});
