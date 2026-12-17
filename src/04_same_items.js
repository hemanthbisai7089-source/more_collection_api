const removeDuplicates = (array) =>
  array.filter(
    (ele, i) => !array.slice(i + 1).some((elements) => elements === ele),
  );

const intersection = (firstItems, secondItems) => {
  const intersectedElements = firstItems.filter((item) =>
    secondItems.some((secItem) => secItem === item),
  );
  return removeDuplicates(intersectedElements);
};

module.exports = {
  intersection,
};
