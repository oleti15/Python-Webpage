function getList() {
  return input.value ? input.value.split(",") : [];
}

function show(L) {
  output.innerText = "List: [ " + L.join(", ") + " ]";
}

function appendItem() {
  let L = getList();
  L.push(value.value);
  show(L);
}

function insertItem() {
  let L = getList();
  L.splice(index.value, 0, value.value);
  show(L);
}

function removeItem() {
  let L = getList();
  let i = L.indexOf(value.value);
  if (i !== -1) L.splice(i, 1);
  show(L);
}

function popItem() {
  let L = getList();
  L.pop();
  show(L);
}

function indexItem() {
  output.innerText = "Index: " + getList().indexOf(value.value);
}

function sortList() {
  show(getList().sort());
}

function reverseList() {
  show(getList().reverse());
}

function sliceList() {
  let L = getList();
  output.innerText = "Slice: " + L.slice(start.value, end.value);
}

function clearList() {
  show([]);
}

function extendList() {
  show(getList().concat(value.value.split(",")));
}

function minList() {
  output.innerText = "Min: " + Math.min(...getList());
}

function maxList() {
  output.innerText = "Max: " + Math.max(...getList());
}

function countItem() {
  let L = getList();
  output.innerText =
    "Count: " + L.filter(x => x === value.value).length;
}
