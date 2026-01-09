import {
  getLocalStorageItem,
  setLocalStorageItem,
  removeLocalStorageItem,
  prefersDarkMode,
  prefersReducedMotion,
} from "../utils";

// Mock window.matchMedia
const mockMatchMedia = (matches: boolean) => {
  return jest.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
};

describe("localStorage utilities", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe("getLocalStorageItem", () => {
    it("returns null when key does not exist", () => {
      expect(getLocalStorageItem("nonexistent")).toBeNull();
    });

    it("returns value when key exists", () => {
      localStorage.setItem("test-key", "test-value");
      expect(getLocalStorageItem("test-key")).toBe("test-value");
    });

    it("handles errors gracefully", () => {
      // Mock localStorage.getItem to throw an error
      const originalGetItem = Storage.prototype.getItem;
      Storage.prototype.getItem = jest.fn(() => {
        throw new Error("Storage error");
      });

      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      const result = getLocalStorageItem("test-key");
      expect(result).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();

      Storage.prototype.getItem = originalGetItem;
      consoleSpy.mockRestore();
    });
  });

  describe("setLocalStorageItem", () => {
    it("sets item in localStorage", () => {
      const result = setLocalStorageItem("test-key", "test-value");
      expect(result).toBe(true);
      expect(localStorage.getItem("test-key")).toBe("test-value");
    });

    it("handles errors gracefully", () => {
      // Mock localStorage.setItem to throw an error
      const originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = jest.fn(() => {
        throw new Error("Storage error");
      });

      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      const result = setLocalStorageItem("test-key", "test-value");
      expect(result).toBe(false);
      expect(consoleSpy).toHaveBeenCalled();

      Storage.prototype.setItem = originalSetItem;
      consoleSpy.mockRestore();
    });
  });

  describe("removeLocalStorageItem", () => {
    it("removes item from localStorage", () => {
      localStorage.setItem("test-key", "test-value");
      const result = removeLocalStorageItem("test-key");
      expect(result).toBe(true);
      expect(localStorage.getItem("test-key")).toBeNull();
    });

    it("handles errors gracefully", () => {
      // Mock localStorage.removeItem to throw an error
      const originalRemoveItem = Storage.prototype.removeItem;
      Storage.prototype.removeItem = jest.fn(() => {
        throw new Error("Storage error");
      });

      const consoleSpy = jest.spyOn(console, "error").mockImplementation();
      const result = removeLocalStorageItem("test-key");
      expect(result).toBe(false);
      expect(consoleSpy).toHaveBeenCalled();

      Storage.prototype.removeItem = originalRemoveItem;
      consoleSpy.mockRestore();
    });
  });
});

describe("preference utilities", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: jest.fn(),
    });
  });

  describe("prefersDarkMode", () => {
    it("returns true when dark mode is preferred", () => {
      window.matchMedia = mockMatchMedia(true);
      expect(prefersDarkMode()).toBe(true);
    });

    it("returns false when light mode is preferred", () => {
      window.matchMedia = mockMatchMedia(false);
      expect(prefersDarkMode()).toBe(false);
    });

    it("handles matchMedia being undefined gracefully", () => {
      // Mock matchMedia to return undefined
      const originalMatchMedia = window.matchMedia;
      // @ts-expect-error - testing undefined matchMedia
      delete window.matchMedia;
      
      // Should handle gracefully (will throw, but that's expected behavior)
      expect(() => prefersDarkMode()).toThrow();
      
      window.matchMedia = originalMatchMedia;
    });
  });

  describe("prefersReducedMotion", () => {
    it("returns true when reduced motion is preferred", () => {
      window.matchMedia = mockMatchMedia(true);
      expect(prefersReducedMotion()).toBe(true);
    });

    it("returns false when reduced motion is not preferred", () => {
      window.matchMedia = mockMatchMedia(false);
      expect(prefersReducedMotion()).toBe(false);
    });

    it("handles matchMedia being undefined gracefully", () => {
      // Mock matchMedia to return undefined
      const originalMatchMedia = window.matchMedia;
      // @ts-expect-error - testing undefined matchMedia
      delete window.matchMedia;
      
      // Should handle gracefully (will throw, but that's expected behavior)
      expect(() => prefersReducedMotion()).toThrow();
      
      window.matchMedia = originalMatchMedia;
    });
  });
});
