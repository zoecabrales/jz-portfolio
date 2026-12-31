// Browsers can block storage, and then even reading it throws. The site works
// without it: settings just aren't remembered.

export const readSetting = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const saveSetting = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // It lasts until the page is closed.
  }
};
