const difference = (items, excludedItems) =>
  items.filter((item) => !excludedItems.some((excItem) => excItem === item));

module.exports = { difference };
