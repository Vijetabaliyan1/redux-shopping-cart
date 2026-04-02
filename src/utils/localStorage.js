export const loadState = () => {
  try {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : undefined;
  } catch {
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    localStorage.setItem('cart', JSON.stringify(state));
  } catch {}
};