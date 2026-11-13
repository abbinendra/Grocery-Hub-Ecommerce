const toValidPrice = (value) => {
  if (value === null || value === undefined || value === '') return null;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : null;
};

// Stores same-priced products in one node, so duplicate prices are never lost.
export function buildPriceBST(products) {
  let root = null;

  products.forEach((product) => {
    const price = toValidPrice(product.price);
    if (price === null) return;

    const node = { price, products: [product], left: null, right: null };
    if (!root) {
      root = node;
      return;
    }

    let current = root;
    while (current) {
      if (price === current.price) {
        current.products.push(product);
        return;
      }
      if (price < current.price) {
        if (!current.left) {
          current.left = node;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = node;
          return;
        }
        current = current.right;
      }
    }
  });

  return root;
}

export function productsInPriceRange(root, minimum, maximum) {
  const matches = [];
  const visit = (node) => {
    if (!node) return;
    if (node.price > minimum) visit(node.left);
    if (node.price >= minimum && node.price <= maximum) matches.push(...node.products);
    if (node.price < maximum) visit(node.right);
  };
  visit(root);
  return matches;
}

// Stable, recursive merge sort. Equal prices take the left item first.
export function mergeSortByPrice(products) {
  if (products.length <= 1) return products.slice();
  const middle = Math.floor(products.length / 2);
  const left = mergeSortByPrice(products.slice(0, middle));
  const right = mergeSortByPrice(products.slice(middle));
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (toValidPrice(left[leftIndex].price) <= toValidPrice(right[rightIndex].price)) {
      merged.push(left[leftIndex++]);
    } else {
      merged.push(right[rightIndex++]);
    }
  }
  return merged.concat(left.slice(leftIndex), right.slice(rightIndex));
}

export function calculateIndianChange(change) {
  const amount = Number(change);
  if (!Number.isSafeInteger(amount) || amount < 0) return null;

  const denominations = [500, 200, 100, 50, 20, 10, 5, 2, 1];
  let remaining = amount;
  const breakdown = denominations.flatMap((denomination) => {
    const count = Math.floor(remaining / denomination);
    remaining %= denomination;
    return count ? [{ denomination, count }] : [];
  });
  return breakdown;
}

export { toValidPrice };
