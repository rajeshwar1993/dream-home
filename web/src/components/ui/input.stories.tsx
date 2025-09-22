import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "search", "tel", "url"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Enter your text...",
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "Enter your email...",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter your password...",
  },
};

export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter a number...",
  },
};

export const Search: Story = {
  args: {
    type: "search",
    placeholder: "Search...",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
};

export const WithValue: Story = {
  args: {
    value: "Hello World",
    placeholder: "Enter your text...",
  },
};

export const WithLabel: Story = {
  render: args => (
    <div className="space-y-2">
      <label htmlFor="input-with-label" className="text-sm font-medium leading-none">
        Your Name
      </label>
      <Input id="input-with-label" {...args} />
    </div>
  ),
  args: {
    placeholder: "Enter your name...",
  },
};

export const WithError: Story = {
  render: args => (
    <div className="space-y-2">
      <label htmlFor="input-with-error" className="text-sm font-medium leading-none">
        Email Address
      </label>
      <Input id="input-with-error" className="border-destructive" {...args} />
      <p className="text-destructive text-sm">Please enter a valid email address.</p>
    </div>
  ),
  args: {
    type: "email",
    placeholder: "Enter your email...",
    value: "invalid-email",
  },
};