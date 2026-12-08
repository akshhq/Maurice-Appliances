const PRIORITY_CATEGORY_IDS = [
  "water-heaters",
  "fans",
  "kitchen-appliances",
  "mixer-grinders",
];

export function getFinderVisibleCategories(categories, expanded = false) {
  if (expanded) return categories;

  const priority = PRIORITY_CATEGORY_IDS.map((id) =>
    categories.find((category) => category.id === id),
  ).filter(Boolean);
  const remaining = categories.filter(
    (category) => !PRIORITY_CATEGORY_IDS.includes(category.id),
  );

  return [...priority, ...remaining].slice(0, 4);
}

export function getFinderInitiallyExpanded(categories, categoryId) {
  if (!categoryId) return false;
  return !getFinderVisibleCategories(categories).some(({ id }) => id === categoryId);
}

export function buildFinderSearch(search, { categoryId, spec = "" }) {
  const params = new URLSearchParams(search);
  params.set("finderCat", categoryId);
  if (spec) {
    params.set("finderSpec", spec);
  } else {
    params.delete("finderSpec");
  }
  return `?${params.toString()}`;
}
