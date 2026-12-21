import { render, screen } from "@testing-library/react";
import { Greeting } from "@/components/Greeting";

describe("Greeting", () => {
  it("renders the name in a heading", () => {
    render(<Greeting name="Defect Tracker" />);
    expect(
      screen.getByRole("heading", { name: "Welcome to Defect Tracker" }),
    ).toBeInTheDocument();
  });
});
