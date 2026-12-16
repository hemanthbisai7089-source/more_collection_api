const orderBy = (items, selectValue, direction) => {
  return direction === "asc"
    ? items.toSorted((l, r) => selectValue(l) - selectValue(r))
    : items.toSorted((l, r) => selectValue(r) - selectValue(l));
};

module.exports = { orderBy };
