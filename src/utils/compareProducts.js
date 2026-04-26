export function getBetterProduct(productA, productB) {
  if (!productA || !productB) return null;

  if (productA.rating > productB.rating) {
    return { winner: productA, reason: "Higher rating" };
  }

  if (productB.rating > productA.rating) {
    return { winner: productB, reason: "Higher rating" };
  }

  if (productA.price < productB.price) {
    return { winner: productA, reason: "Same rating, lower price" };
  }

  if (productB.price < productA.price) {
    return { winner: productB, reason: "Same rating, lower price" };
  }

  if (productA.reviews > productB.reviews) {
    return { winner: productA, reason: "More customer reviews" };
  }

  if (productB.reviews > productA.reviews) {
    return { winner: productB, reason: "More customer reviews" };
  }

  return { winner: productA, reason: "Both products are very similar" };
}
