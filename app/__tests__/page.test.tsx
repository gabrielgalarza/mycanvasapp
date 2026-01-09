import { render, screen } from "@testing-library/react";
import Home from "../page";

// Mock the Editor component
jest.mock("@/components/Editor", () => {
  return function MockEditor() {
    return <div data-testid="editor">Editor Component</div>;
  };
});

// Mock ErrorBoundary
jest.mock("@/components/ErrorBoundary", () => {
  return {
    ErrorBoundary: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  };
});

describe("Home Page", () => {
  it("renders the page title", () => {
    render(<Home />);
    expect(screen.getByText("Best Canvas Ever")).toBeInTheDocument();
  });

  it("renders the subtitle", () => {
    render(<Home />);
    expect(
      screen.getByText("A simple, fast notes app for non-designers and fast movers")
    ).toBeInTheDocument();
  });

  it("renders the Editor component", () => {
    render(<Home />);
    expect(screen.getByTestId("editor")).toBeInTheDocument();
  });

  it("has proper semantic structure", () => {
    render(<Home />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
