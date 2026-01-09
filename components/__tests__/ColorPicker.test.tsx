import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import ColorPicker from "../ColorPicker";

describe("ColorPicker", () => {
  const mockOnChange = jest.fn();
  const mockOnApply = jest.fn();

  const defaultProps = {
    color: "#000000",
    onChange: mockOnChange,
    onApply: mockOnApply,
    label: "Text Color",
    isBackground: false,
    hasSelection: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders with correct label", () => {
    render(<ColorPicker {...defaultProps} />);
    expect(screen.getByText("Text Color:")).toBeInTheDocument();
  });

  it("displays all preset colors", () => {
    render(<ColorPicker {...defaultProps} />);
    const presetButtons = screen.getAllByRole("button", { name: /Select .* for Text Color/ });
    expect(presetButtons).toHaveLength(8);
  });

  it("calls onChange when preset color is clicked", () => {
    render(<ColorPicker {...defaultProps} />);
    const redButton = screen.getByRole("button", { name: /Select Red for Text Color/ });
    fireEvent.click(redButton);
    expect(mockOnChange).toHaveBeenCalledWith("#FF0000");
  });

  it("shows selected state for current color", () => {
    render(<ColorPicker {...defaultProps} color="#FF0000" />);
    const redButton = screen.getByRole("button", { name: /Select Red for Text Color/ });
    expect(redButton).toHaveAttribute("aria-pressed", "true");
  });

  it("disables Apply button when no text is selected", () => {
    render(<ColorPicker {...defaultProps} hasSelection={false} />);
    const applyButton = screen.getByRole("button", { name: /Select text to apply color/ });
    expect(applyButton).toBeDisabled();
    expect(applyButton).toHaveAttribute("aria-disabled", "true");
  });

  it("enables Apply button when text is selected", () => {
    render(<ColorPicker {...defaultProps} hasSelection={true} />);
    const applyButton = screen.getByRole("button", { name: /Apply Black color/ });
    expect(applyButton).not.toBeDisabled();
  });

  it("shows color name in Apply button when text is selected", () => {
    render(<ColorPicker {...defaultProps} hasSelection={true} color="#FF0000" />);
    expect(screen.getByText("Apply Red")).toBeInTheDocument();
  });

  it("shows success feedback after applying", async () => {
    render(<ColorPicker {...defaultProps} hasSelection={true} />);
    const applyButton = screen.getByRole("button", { name: /Apply Black color/ });
    fireEvent.click(applyButton);

    expect(mockOnApply).toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.getByText("Applied!")).toBeInTheDocument();
    });
  });

  it("hides success feedback after 2 seconds", async () => {
    jest.useFakeTimers();
    const { rerender } = render(<ColorPicker {...defaultProps} hasSelection={true} />);
    const applyButton = screen.getByRole("button", { name: /Apply Black color/ });
    
    await waitFor(() => {
      fireEvent.click(applyButton);
    });

    await waitFor(() => {
      expect(screen.getByText("Applied!")).toBeInTheDocument();
    });

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    await waitFor(() => {
      expect(screen.queryByText("Applied!")).not.toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it("does not show Apply button for background color picker", () => {
    render(<ColorPicker {...defaultProps} isBackground={true} />);
    expect(screen.queryByRole("button", { name: /Apply/ })).not.toBeInTheDocument();
  });

  it("has proper ARIA labels for accessibility", () => {
    render(<ColorPicker {...defaultProps} />);
    expect(screen.getByRole("group", { name: "Text Color presets" })).toBeInTheDocument();
    expect(screen.getByLabelText("Custom text color selector")).toBeInTheDocument();
  });
});
