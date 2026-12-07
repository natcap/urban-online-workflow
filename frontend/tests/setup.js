import { vi } from 'vitest';

// ResizeObserver is not available in jsdom; used by Map
const ResizeObserverMock = vi.fn(function () {
  return {
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }
});
vi.stubGlobal('ResizeObserver', ResizeObserverMock)
