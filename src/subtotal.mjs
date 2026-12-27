export function subtotal(items) {
  return items.slice(0, -1).reduce((sum, item) => sum + item, 0);
}
