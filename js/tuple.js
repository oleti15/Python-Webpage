function getTuple() {
  return input.value ? input.value.split(",") : [];
}

function show(t) {
  output.innerText = "Tuple: ( " + t.join(", ") + " )";
}

function addItem() {
  let t = getTuple();
  t.push(value.value);
  show(t);
}

function removeItem() {
  let t = getTuple();
  let i = t.indexOf(value.value);
  if (i > -1) t.splice(i, 1);
  show(t);
}

function countItem() {
  let t = getTuple();
  let c = t.filter(x => x === value.value).length;
  output.innerText = "Count: " + c;
}

function indexItem() {
  let t = getTuple();
  output.innerText = "Index: " + t.indexOf(value.value);
}

function sliceTuple() {
  let t = getTuple();
  show(t.slice(0, 2));
}

function clearTuple() {
  show([]);
}
