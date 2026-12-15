import preview from "#.storybook/preview";
import { Canvas } from "@storybook/addon-docs/blocks";
import { Descriptionlist } from "./Descriptionlist";
import { List } from "./Lists";
import { getCaptionForLocale } from "./ListsUtils";

const listItems = [
  { text: "Build inclusive and sustainable development" },
  { text: "Support effective, accountable institutions" },
  { text: "Advance climate action and resilience" },
];

const descriptionItems = getCaptionForLocale("english");

const renderDescriptionList = () => (
  <Descriptionlist data={descriptionItems} />
);

const meta = preview.meta({
  title: "Foundation/Typography/Lists",
  component: List,
  argTypes: {
    type: {
      name: "List type",
      control: { type: "inline-radio" },
      options: ["ul", "ol"],
      description: "Choose an unordered list (ul) or an ordered list (ol).",
    },
    data: {
      control: { type: "object" },
      description: "List items, each with a text value.",
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <h1>Lists</h1>
          <p>
            Use lists to group related information. Choose an unordered list
            when item order does not matter, an ordered list when sequence
            matters, and a description list for terms paired with explanations.
          </p>

          <h2>Unordered list</h2>
          <p>
            The <code>ul</code> element presents related items without implying
            a sequence.
          </p>
          <Canvas of={UnorderedList} />

          <h2>Ordered list</h2>
          <p>
            The <code>ol</code> element presents items in a meaningful order,
            such as steps in a process.
          </p>
          <Canvas of={OrderedList} />

          <h2>Description list</h2>
          <p>
            A description list pairs each term (<code>dt</code>) with its
            description (<code>dd</code>).
          </p>
          <Canvas of={DescriptionList} />

          <h2>Data format</h2>
          <p>
            Pass list items as objects with a <code>text</code> property. A
            description list uses objects with <code>label</code> and{" "}
            <code>text</code> properties.
          </p>
        </>
      ),
    },
  },
});

export const UnorderedList = meta.story({
  args: {
    type: "ul",
    data: listItems,
  },
  name: "Unordered list",
});

export const OrderedList = meta.story({
  args: {
    type: "ol",
    data: listItems,
  },
  name: "Ordered list",
});

export const DescriptionList = meta.story({
  render: renderDescriptionList,
  name: "Description list",
});
