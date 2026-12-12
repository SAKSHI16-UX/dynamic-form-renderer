import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DynamicForm from "./DynamicForm";
import type { FormSchema } from "../types/form";

const schema: FormSchema = {
  title: "Test form",
  fields: [
    { id: "name", type: "text", label: "Name", required: true, minLength: 2 },
    { id: "topic", type: "select", label: "Topic", required: true, options: ["A", "B"] },
    { id: "agree", type: "checkbox", label: "Agree", required: true }
  ]
};

describe("DynamicForm", () => {
  it("renders text, select and checkbox controls", () => {
    render(<DynamicForm schema={schema} onSubmit={vi.fn()} />);
    expect(screen.getByLabelText(/Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Topic/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Agree/)).toBeInTheDocument();
  });

  it("shows validation messages for required fields", () => {
    render(<DynamicForm schema={schema} onSubmit={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /submit response/i }));
    expect(screen.getAllByText("This field is required.")).toHaveLength(3);
  });

  it("submits valid values", () => {
    const onSubmit = vi.fn();
    render(<DynamicForm schema={schema} onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText(/Name/), { target: { value: "Sakshi" } });
    fireEvent.change(screen.getByLabelText(/Topic/), { target: { value: "A" } });
    fireEvent.click(screen.getByLabelText(/Agree/));
    fireEvent.click(screen.getByRole("button", { name: /submit response/i }));
    expect(onSubmit).toHaveBeenCalledWith({ name: "Sakshi", topic: "A", agree: true });
  });
});