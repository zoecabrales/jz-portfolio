import "@testing-library/jest-dom/vitest";

// The test page has no layout, so these browser features are missing from it.
// Everything counts as in view, and animations are off.
window.IntersectionObserver = class {
  constructor(callback) {
    this.callback = callback;
  }
  observe(target) {
    this.callback([{ target, isIntersecting: true }]);
  }
  disconnect() {}
};

window.ResizeObserver = class {
  observe() {}
  disconnect() {}
};

window.matchMedia = (query) => ({
  matches: query.includes("prefers-reduced-motion"),
  addEventListener() {},
  removeEventListener() {},
});

window.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
window.HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event("close"));
};
