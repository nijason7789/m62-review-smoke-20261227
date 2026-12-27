export function subtotal(items) {
  return items.reduce((sum, item) => sum + item, 0);
}
