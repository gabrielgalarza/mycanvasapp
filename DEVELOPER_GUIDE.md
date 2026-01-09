# Developer Guide - Best Canvas Ever

## Overview

This guide provides technical documentation for developers working on the Best Canvas Ever application.

## Project Structure

```
best-canvas-ever/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme support
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles and design tokens
├── components/            # React components
│   ├── Editor.tsx         # Main editor component
│   ├── ColorPicker.tsx    # Color picker with smart states
│   ├── ErrorBoundary.tsx  # Error boundary component
│   └── __tests__/         # Component tests
├── lib/                   # Utilities
│   ├── design-tokens.ts   # Adobe Spectrum design tokens
│   ├── storage.ts         # localStorage utilities
│   └── utils.ts           # General utilities
└── types/                 # TypeScript type definitions
```

## Component APIs

### Editor Component

Main editor component with text selection detection and clear confirmation.

**Props**: None (self-contained)

**Features**:
- Text selection detection via `selectionchange` event
- Auto-save to localStorage
- Clear confirmation with undo
- Workflow guidance helper text

**State Management**:
- `content`: Current editor content (string)
- `selectedColor`: Selected text color (string)
- `backgroundColor`: Editor background color (string)
- `hasSelection`: Whether text is currently selected (boolean)
- `showClearConfirm`: Whether to show clear confirmation (boolean)
- `showUndo`: Whether to show undo notification (boolean)

**Key Methods**:
- `checkSelection()`: Checks if text is selected in the editor
- `applyColor()`: Applies selected color to selected text
- `handleClearClick()`: Handles clear button click with confirmation
- `handleUndo()`: Restores content after clear

### ColorPicker Component

Color picker with smart states and visual feedback.

**Props**:
```typescript
interface ColorPickerProps {
  color: string;              // Current selected color (hex)
  onChange: (color: string) => void;  // Callback when color changes
  onApply: () => void;        // Callback when Apply is clicked
  label?: string;             // Label text (default: "Text Color")
  isBackground?: boolean;     // Whether this is for background (default: false)
  hasSelection?: boolean;     // Whether text is selected (default: false)
}
```

**Features**:
- Smart disabled state when no text selected
- Success feedback animation after applying
- Color name display in button
- Enhanced preset button visual hierarchy

**State**:
- `showSuccess`: Whether to show success feedback (boolean)

## Selection Detection

The editor uses the browser's Selection API to detect when text is selected:

```typescript
const checkSelection = useCallback((): void => {
  const selection = window.getSelection();
  setHasSelection(
    selection !== null && 
    selection.rangeCount > 0 && 
    !selection.getRangeAt(0).collapsed
  );
}, []);
```

Event listeners are set up for:
- `selectionchange` - Global selection changes
- `mouseup` - Mouse selection completion
- `keyup` - Keyboard selection (Shift+Arrow keys)

## Color Application

Color is applied using the modern Selection API with fallback to `execCommand`:

```typescript
const span = document.createElement("span");
span.style.color = selectedColor;
range.surroundContents(span);
```

If `surroundContents` fails (complex selections), it falls back to extracting and wrapping contents.

## Clear Confirmation Flow

1. User clicks "Clear" button
2. Component shows "Are you sure?" confirmation
3. User confirms → Content cleared, undo notification shown
4. User can undo within 5 seconds
5. After 5 seconds, undo option disappears

## Design Rules Compliance

### No Blue Colors
- Primary actions use purple (#7c3aed)
- Focus rings use purple
- Success states use green

### Accessibility (WCAG 2.1 AA)
- All interactive elements have ARIA labels
- Keyboard navigation supported
- Focus indicators visible
- Screen reader announcements for state changes
- Color contrast meets 4.5:1 minimum

### Adobe Spectrum Design
- 8px spacing grid
- Consistent typography scale
- Design tokens in `lib/design-tokens.ts`
- Button variants (primary, secondary, destructive)

## Testing

Run tests with:
```bash
npm test              # Run once
npm run test:watch    # Watch mode
npm run test:coverage # With coverage
```

Test files are co-located with components in `__tests__` directories.

**Test Coverage**:
- Component rendering
- User interactions
- State management
- Accessibility attributes
- Error handling

## Performance Optimizations

- Components wrapped with `memo()` to prevent unnecessary re-renders
- Event handlers use `useCallback()` for stable references
- Selection detection debounced via event listeners
- Success feedback uses `setTimeout` cleanup

## Error Handling

- localStorage operations wrapped in try-catch
- Selection API has fallback to execCommand
- ErrorBoundary component catches React errors
- Console errors logged for debugging

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Selection API support required
- localStorage support required
- CSS Grid and Flexbox support required

## Future Enhancements

See Jira ticket SCRUM-5 for planned improvements:
- Enhanced undo functionality
- Animation polish
- Additional workflow guidance

## Contributing

1. Follow TypeScript strict mode (no `any` types)
2. Maintain test coverage above 80%
3. Follow Adobe Spectrum design patterns
4. Ensure WCAG 2.1 AA compliance
5. No blue colors in design
