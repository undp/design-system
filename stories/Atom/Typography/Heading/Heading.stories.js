import preview from "#.storybook/preview";
import { Canvas } from "@storybook/addon-docs/blocks";
import { Heading } from "./Heading";

const renderHeadingScale = () => (
  <>
    <Heading type="1" label="Heading level 1" />
    <Heading type="2" label="Heading level 2" />
    <Heading type="3" label="Heading level 3" />
    <Heading type="4" label="Heading level 4" />
    <Heading type="5" label="Heading level 5" />
    <Heading type="6" label="Heading level 6" />
  </>
);

const meta = preview.meta({
  title: "Foundation/Typography/Headers",
  component: Heading,
  argTypes: {
    type: {
      name: "Heading level",
      control: { type: "select" },
      options: ["1", "2", "3", "4", "5", "6"],
      description: "Selects the semantic HTML heading level, from h1 to h6.",
    },
    label: {
      control: { type: "text" },
      description: "Text displayed inside the heading.",
    },
    applyFitTitle: {
      name: "Fit heading text",
      control: { type: "boolean" },
      description:
        "Adjusts the heading font size to fit its available width. Enabled by default for level 2 headings.",
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <h1>Headings</h1>
          <p>
            Use headings to organize page content into a clear, hierarchical
            structure. Choose the heading level based on the content outline,
            rather than its visual appearance.
          </p>

          <h2>Heading levels</h2>
          <p>
            The component renders the matching semantic HTML element, from{" "}
            <code>h1</code> through <code>h6</code>.
          </p>
          <Canvas of={HeadingScale} />

          <h2>Usage</h2>
          <p>
            Set <code>type</code> to a level from <code>"1"</code> to{" "}
            <code>"6"</code> and pass the heading text in <code>label</code>.
            Level 2 headings use text fitting by default; set{" "}
            <code>applyFitTitle</code> to override that behavior.
          </p>
          <Canvas of={HeadingStory} />
        </>
      ),
    },
  },
});

export const HeadingScale = meta.story({
  render: renderHeadingScale,
  name: "Heading levels",
});

export const HeadingStory = meta.story({
  args: {
    type: "2",
    label: "A clear, descriptive heading",
  },
  name: "Heading",
});
