import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Typography } from "./typography";

const meta: Meta<typeof Typography> = {
  title: "Atoms/Typography",
  component: Typography,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["h1", "h2", "h3", "h4", "p", "blockquote", "ul", "code", "lead", "large", "small", "muted"],
    },
    as: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Heading1: Story = {
  args: {
    variant: "h1",
    children: "The Joke Tax Chronicles",
  },
};

export const Heading2: Story = {
  args: {
    variant: "h2",
    children: "The People of the Kingdom",
  },
};

export const Heading3: Story = {
  args: {
    variant: "h3",
    children: "The Joke Tax",
  },
};

export const Heading4: Story = {
  args: {
    variant: "h4",
    children: "People stopped telling jokes",
  },
};

export const Paragraph: Story = {
  args: {
    variant: "p",
    children:
      "The king, seeing how much happier his subjects were, realized that the real treasure was the laughter he had facilitated along the way.",
  },
};

export const Blockquote: Story = {
  args: {
    variant: "blockquote",
    children: "After all, he said, 'I never expected the Spanish Inquisition.'",
  },
};

export const InlineCode: Story = {
  args: {
    variant: "code",
    children: "npm install @shadcn/ui",
  },
};

export const Lead: Story = {
  args: {
    variant: "lead",
    children: "A modal dialog that interrupts the user with important content and expects a response.",
  },
};

export const Large: Story = {
  args: {
    variant: "large",
    children: "Are you absolutely sure?",
  },
};

export const Small: Story = {
  args: {
    variant: "small",
    children: "Enter your email address.",
  },
};

export const Muted: Story = {
  args: {
    variant: "muted",
    children: "This action cannot be undone.",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1">Heading 1</Typography>
      <Typography variant="h2">Heading 2</Typography>
      <Typography variant="h3">Heading 3</Typography>
      <Typography variant="h4">Heading 4</Typography>
      <Typography variant="p">
        This is a paragraph with some text to demonstrate the typography component.
      </Typography>
      <Typography variant="blockquote">This is a blockquote example.</Typography>
      <Typography variant="code">{`const example = "code";`}</Typography>
      <Typography variant="lead">This is lead text.</Typography>
      <Typography variant="large">This is large text.</Typography>
      <Typography variant="small">This is small text.</Typography>
      <Typography variant="muted">This is muted text.</Typography>
    </div>
  ),
};