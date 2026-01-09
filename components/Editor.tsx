"use client";

import { useState, useRef, useEffect, useCallback, memo } from "react";
import ColorPicker from "./ColorPicker";

// Default sample text for new users
const DEFAULT_SAMPLE_TEXT = "Start typing here or select this text to change its color!";

function Editor() {
  const [content, setContent] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("#000000");
  const [backgroundColor, setBackgroundColor] = useState<string>("#ffffff");
  const [hasSelection, setHasSelection] = useState<boolean>(false);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const [showUndo, setShowUndo] = useState<boolean>(false);
  const [lastContent, setLastContent] = useState<string>("");
  const editorRef = useRef<HTMLDivElement>(null);

  // Check for text selection
  const checkSelection = useCallback((): void => {
    const selection = window.getSelection();
    setHasSelection(
      selection !== null && selection.rangeCount > 0 && !selection.getRangeAt(0).collapsed
    );
  }, []);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("canvas-note");
      const savedBgColor = localStorage.getItem("canvas-bg-color");

      if (saved && editorRef.current) {
        setContent(saved);
        editorRef.current.innerHTML = saved;
      } else if (editorRef.current && !saved) {
        // Add default sample text for new users
        editorRef.current.innerHTML = DEFAULT_SAMPLE_TEXT;
        setContent(DEFAULT_SAMPLE_TEXT);
      }

      if (savedBgColor) {
        setBackgroundColor(savedBgColor);
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error);
    }
  }, []);

  // Monitor selection changes
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const handleSelectionChange = (): void => {
      checkSelection();
    };

    document.addEventListener("selectionchange", handleSelectionChange);
    editor.addEventListener("mouseup", checkSelection);
    editor.addEventListener("keyup", checkSelection);

    return () => {
      document.removeEventListener("selectionchange", handleSelectionChange);
      editor.removeEventListener("mouseup", checkSelection);
      editor.removeEventListener("keyup", checkSelection);
    };
  }, [checkSelection]);

  // Save to localStorage with error handling
  const handleInput = useCallback((): void => {
    if (editorRef.current) {
      try {
        const html = editorRef.current.innerHTML;
        // Remove default text class if user starts typing
        if (html !== DEFAULT_SAMPLE_TEXT && editorRef.current.classList.contains("has-default-text")) {
          editorRef.current.classList.remove("has-default-text");
        }
        setContent(html);
        localStorage.setItem("canvas-note", html);
      } catch (error) {
        console.error("Error saving to localStorage:", error);
      }
    }
  }, []);

  // Save background color when it changes
  useEffect(() => {
    try {
      localStorage.setItem("canvas-bg-color", backgroundColor);
    } catch (error) {
      console.error("Error saving background color:", error);
    }
  }, [backgroundColor]);

  const applyColor = useCallback((): void => {
    if (editorRef.current && hasSelection) {
      try {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          if (!range.collapsed) {
            const span = document.createElement("span");
            span.style.color = selectedColor;
            try {
              range.surroundContents(span);
            } catch (e) {
              const contents = range.extractContents();
              span.appendChild(contents);
              range.insertNode(span);
            }
            selection.removeAllRanges();
            editorRef.current.focus();
            handleInput();
          }
        }
      } catch (error) {
        console.error("Error applying color:", error);
        if (editorRef.current) {
          document.execCommand("foreColor", false, selectedColor);
          editorRef.current.focus();
          handleInput();
        }
      }
    }
  }, [selectedColor, hasSelection, handleInput]);

  const handleClearClick = useCallback((): void => {
    if (!showClearConfirm) {
      setShowClearConfirm(true);
      if (editorRef.current) {
        setLastContent(editorRef.current.innerHTML);
      }
    } else {
      if (editorRef.current) {
        editorRef.current.innerHTML = "";
        setContent("");
        try {
          localStorage.removeItem("canvas-note");
          setBackgroundColor("#ffffff");
          localStorage.removeItem("canvas-bg-color");
        } catch (error) {
          console.error("Error clearing localStorage:", error);
        }
      }
      setShowClearConfirm(false);
      setShowUndo(true);
      setTimeout(() => setShowUndo(false), 5000);
    }
  }, [showClearConfirm]);

  const handleUndo = useCallback((): void => {
    if (editorRef.current && lastContent) {
      editorRef.current.innerHTML = lastContent;
      setContent(lastContent);
      try {
        localStorage.setItem("canvas-note", lastContent);
      } catch (error) {
        console.error("Error undoing clear:", error);
      }
      setShowUndo(false);
      setShowClearConfirm(false);
    }
  }, [lastContent]);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800 shadow-sm">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700"
        role="toolbar"
        aria-label="Editor toolbar"
      >
        <ColorPicker
          color={selectedColor}
          onChange={setSelectedColor}
          onApply={applyColor}
          label="Text Color"
          hasSelection={hasSelection}
        />
        <ColorPicker
          color={backgroundColor}
          onChange={setBackgroundColor}
          onApply={() => {
            // Background applies immediately
          }}
          label="Background"
          isBackground={true}
        />
        <div className="flex items-center gap-2">
          {showClearConfirm ? (
            <>
              <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                Are you sure?
              </span>
              <button
                type="button"
                onClick={handleClearClick}
                className="px-4 py-2 bg-red-600 dark:bg-red-700 text-white rounded-md hover:bg-red-700 dark:hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                aria-label="Confirm clear all content"
              >
                Yes, Clear
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                aria-label="Cancel clear"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleClearClick}
              className="px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md hover:bg-red-200 dark:hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
              aria-label="Clear all content"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Helper text */}
      <div className="mb-2 text-xs text-gray-500 dark:text-gray-400">
        {hasSelection ? (
          <span className="text-green-600 dark:text-green-400">
            ✓ Text selected. Choose a color and click Apply.
          </span>
        ) : (
          <span>Select text, choose a color, then click Apply</span>
        )}
      </div>

      {/* Undo notification */}
      {showUndo && (
        <div className="mb-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md flex items-center justify-between">
          <span className="text-sm text-yellow-800 dark:text-yellow-200">Content cleared</span>
          <button
            type="button"
            onClick={handleUndo}
            className="text-sm text-yellow-800 dark:text-yellow-200 underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-yellow-500 rounded"
            aria-label="Undo clear"
          >
            Undo
          </button>
        </div>
      )}

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        onFocus={(e) => {
          // Clear default text on first focus if it's still the default
          if (e.currentTarget.innerHTML === DEFAULT_SAMPLE_TEXT) {
            e.currentTarget.innerHTML = "";
            handleInput();
          }
        }}
        className="min-h-[400px] p-4 border border-gray-200 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors prose dark:prose-invert max-w-none"
        style={{
          color: selectedColor,
          backgroundColor: backgroundColor,
        }}
        role="textbox"
        aria-label="Note editor"
        aria-multiline="true"
        data-placeholder="Start typing here or select this text to change its color!"
        suppressContentEditableWarning
        tabIndex={0}
      />
    </div>
  );
}

export default memo(Editor);
