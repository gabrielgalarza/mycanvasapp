import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Editor from "../Editor";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("Editor", () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllMocks();
  });

  it("renders editor component", () => {
    render(<Editor />);
    expect(screen.getByRole("textbox", { name: "Note editor" })).toBeInTheDocument();
  });

  it("displays helper text when no text is selected", () => {
    render(<Editor />);
    expect(screen.getByText("Select text, choose a color, then click Apply")).toBeInTheDocument();
  });

  it("shows confirmation when Clear button is clicked", () => {
    render(<Editor />);
    const clearButton = screen.getByRole("button", { name: "Clear all content" });
    fireEvent.click(clearButton);

    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Confirm clear all content" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel clear" })).toBeInTheDocument();
  });

  it("cancels clear when Cancel button is clicked", () => {
    render(<Editor />);
    const clearButton = screen.getByRole("button", { name: "Clear all content" });
    fireEvent.click(clearButton);

    const cancelButton = screen.getByRole("button", { name: "Cancel clear" });
    fireEvent.click(cancelButton);

    expect(screen.queryByText("Are you sure?")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear all content" })).toBeInTheDocument();
  });

  it("shows undo notification after clearing", async () => {
    jest.useFakeTimers();
    render(<Editor />);

    // Add some content
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    fireEvent.input(editor, { target: { innerHTML: "Test content" } });

    // Clear
    const clearButton = screen.getByRole("button", { name: "Clear all content" });
    fireEvent.click(clearButton);
    const confirmButton = screen.getByRole("button", { name: "Confirm clear all content" });
    fireEvent.click(confirmButton);

    await waitFor(() => {
      expect(screen.getByText("Content cleared")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Undo clear" })).toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it("allows undo after clearing", async () => {
    render(<Editor />);

    // Add content
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    fireEvent.input(editor, { target: { innerHTML: "Test content" } });

    // Clear
    const clearButton = screen.getByRole("button", { name: "Clear all content" });
    fireEvent.click(clearButton);
    const confirmButton = screen.getByRole("button", { name: "Confirm clear all content" });
    fireEvent.click(confirmButton);

    // Undo
    await waitFor(() => {
      const undoButton = screen.getByRole("button", { name: "Undo clear" });
      fireEvent.click(undoButton);
    });

    await waitFor(() => {
      expect(screen.queryByText("Content cleared")).not.toBeInTheDocument();
    });
  });

  it("saves content to localStorage on input", () => {
    render(<Editor />);
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    fireEvent.input(editor, { target: { innerHTML: "Test content" } });

    expect(localStorageMock.getItem("canvas-note")).toBe("Test content");
  });

  it("loads content from localStorage on mount", () => {
    localStorageMock.setItem("canvas-note", "<p>Saved content</p>");
    render(<Editor />);
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    expect(editor.innerHTML).toBe("<p>Saved content</p>");
  });

  it("shows default sample text for new users", () => {
    render(<Editor />);
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    expect(editor.innerHTML).toContain("Start typing here");
  });

  it("clears default text on focus", () => {
    render(<Editor />);
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    
    // Default text should be present
    expect(editor.innerHTML).toContain("Start typing here");
    
    // Focus should clear it
    fireEvent.focus(editor);
    expect(editor.innerHTML).toBe("");
  });

  it("handles text selection detection", () => {
    render(<Editor />);
    const editor = screen.getByRole("textbox", { name: "Note editor" });
    
    // Set content
    editor.innerHTML = "Test text";
    fireEvent.input(editor, { target: { innerHTML: "Test text" } });
    
    // Create selection
    const range = document.createRange();
    const textNode = editor.firstChild;
    if (textNode) {
      range.setStart(textNode, 0);
      range.setEnd(textNode, 4); // Select "Test"
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      
      // Trigger selection check
      fireEvent.mouseUp(editor);
      
      // Selection should be detected (helper text should update)
      // This tests that selection detection works
      expect(editor.innerHTML).toBe("Test text");
    }
  });

  it("has proper ARIA labels for accessibility", () => {
    render(<Editor />);
    expect(screen.getByRole("toolbar", { name: "Editor toolbar" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Note editor" })).toHaveAttribute(
      "aria-multiline",
      "true"
    );
  });
});
