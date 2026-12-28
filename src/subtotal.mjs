export function subtotal(items) {
  return items.slice(0, items.length - 1).reduce((sum, item) => sum + item, 0);
}
