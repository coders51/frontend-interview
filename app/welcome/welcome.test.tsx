import { render, screen } from "@testing-library/react";
import { Welcome } from "./welcome";

describe("Welcome", () => {
  it("renders the heading", () => {
    render(<Welcome />);
    expect(screen.getByText("What's next?")).toBeInTheDocument();
  });

  it("renders resource links", () => {
    render(<Welcome />);
    expect(screen.getByText("React Router Docs")).toBeInTheDocument();
    expect(screen.getByText("Join Discord")).toBeInTheDocument();
  });
});
