import preview from "#.storybook/preview";
import { Canvas, Source } from "@storybook/addon-docs/blocks";
import { ImageRevealCards } from "./ImageRevealCards";
import { getCaptionForLocale } from "./ImageRevealCardsUtils";

const meta = preview.meta({
  title: "Patterns/Card grids/Image reveal cards",
  parameters: {
    docs: {
      page: () => (
        <>
          <h1>Image Reveal Cards</h1>
          <p>
            This is just a collection of the{" "}
            <a href="/docs/components-ui-components-cards-image-reveal-card--image-reveal-card">
              Featured card
            </a>
          </p>

          <Canvas of={ImageRevealCardsStory} />

          <hr />

          <h3>Usage</h3>
          <ul>
            <li>Copy the HTML from the canvas</li>
            <li>
              Include the CSS and JS resource defined in the{" "}
              <em>Image reveal card</em>
            </li>
            <li>
              Include the{" "}
              <code>dist/css/components/image-reveal-cards.min.css</code> file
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
    <ImageRevealCards
      data={caption.data}
      label={caption.label}
      {...args}
    ></ImageRevealCards>
  );
};

export const ImageRevealCardsStory = meta.story({
  render: Template,
  name: "Image Reveal Cards",
});
