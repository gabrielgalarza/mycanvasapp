"use client";

import { memo, useState, useEffect } from "react";

export interface ImprovedColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  onApply: () => void;
  label?: string;
  isBackground?: boolean;
  hasSelection?: boolean; // New prop to indicate if text is selected
}

// No blue colors per design rules
const PRESET_COLORS = [
  { value: "#000000", name: "Black" },
  { value: "#FF0000", name: "Red" },
  { value: "#00FF00", name: "Green" },
  { value: "#FF00FF", name: "Magenta" },
  { value: "#FFFF00", name: "Yellow" },
  { value: "#FFA500", name: "Orange" },
  { value: "#800080", name: "Purple" },
  { value: "#00FFFF", name: "Cyan" },
];

const PRESET_BACKGROUND_COLORS = [
  { value: "#ffffff", name: "White" },
  { value: "#f0f0f0", name: "Light Gray" },
  { value: "#ffe6e6", name: "Light Red" },
  { value: "#e6ffe6", name: "Light Green" },
  { value: "#fff9e6", name: "Light Yellow" },
  { value: "#f0e6ff", name: "Light Purple" },
  { value: "#ffe6f0", name: "Light Pink" },
  { value: "#e6f5ff", name: "Light Cyan" },
];

function ImprovedColorPicker({
  color,
  onChange,
  onApply,
  label = "Text Color",
  isBackground = false,
  hasSelection = false,
}: ImprovedColorPickerProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const presetColors = isBackground ? PRESET_BACKGROUND_COLORS : PRESET_COLORS;
  const selectedColorName = presetColors.find((c) => c.value === color)?.name || "Custom";

  // Show success feedback after applying
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  const handleApply = (): void => {
    onApply();
    if (!isBackground) {
      setShowSuccess(true);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={`color-picker-${label}`} className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}:
      </label>
      <div className="flex gap-2" role="group" aria-label={`${label} presets`}>
        {presetColors.map((preset) => (
          <button
            key={preset.value}
            type="button"
            onClick={() => onChange(preset.value)}
            className={`w-8 h-8 rounded border-2 transition-all focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
              color === preset.value
                ? "border-gray-900 dark:border-gray-100 scale-110 ring-2 ring-purple-500"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-500 hover:scale-105"
            }`}
            style={{ backgroundColor: preset.value }}
            title={`${preset.name} (${preset.value})`}
            aria-label={`Select ${preset.name} for ${label}`}
            aria-pressed={color === preset.value}
          />
        ))}
      </div>
      <label htmlFor={`color-input-${label}`} className="sr-only">
        Custom {label.toLowerCase()} picker
      </label>
      <input
        id={`color-input-${label}`}
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        className="w-10 h-8 cursor-pointer rounded border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
        aria-label={`Custom ${label.toLowerCase()} selector`}
      />
      {!isBackground && (
        <div className="relative">
          <button
            type="button"
            onClick={handleApply}
            disabled={!hasSelection}
            className={`px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all flex items-center gap-2 ${
              hasSelection
                ? "bg-purple-600 text-white hover:bg-purple-700 active:scale-95"
                : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            }`}
            aria-label={hasSelection ? `Apply ${selectedColorName} color` : "Select text to apply color"}
            aria-disabled={!hasSelection}
            title={hasSelection ? `Apply ${selectedColorName}` : "Select text first to apply color"}
          >
            {showSuccess ? (
              <>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Applied!</span>
              </>
            ) : (
              <>
                <span className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: color }} />
                <span>{hasSelection ? `Apply ${selectedColorName}` : "Select text first"}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(ImprovedColorPicker);
