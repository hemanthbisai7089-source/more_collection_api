const partitionBy = function (items, selectKey) {
  const partition = [];
  let index = 0;
  while (index < items.length) {
    const group = [items[index]];
    while (selectKey(items[index]) === selectKey(items[index + 1])) {
      group.push(items[index + 1]);
      index++;
    }
    index++;
    partition.push(group);
  }
  return partition;
};

module.exports = { partitionBy };
