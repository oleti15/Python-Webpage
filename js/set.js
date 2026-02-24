function getSetA() {
  return new Set(input.value ? input.value.split(",") : []);
}

function getSetB() {
  return new Set(value.value ? value.value.split(",") : []);
}

function show(s) {
  output.innerText = "Set: { " + [...s].join(", ") + " }";
}

/* BASIC METHODS */

function addItem() {
  let s = getSetA();
  s.add(value.value);
  show(s);
}

function updateSet() {
  let s = getSetA();
  value.value.split(",").forEach(v => s.add(v));
  show(s);
}

function popSet() {
  let s = getSetA();
  let first = s.values().next().value;
  if (first !== undefined) s.delete(first);
  show(s);
}

function removeItem() {
  let s = getSetA();
  s.delete(value.value);
  show(s);
}

function clearSet() {
  show(new Set());
}

/* SET OPERATIONS */

function unionSet() {
  let A = getSetA();
  let B = getSetB();
  show(new Set([...A, ...B]));
}

function intersectionSet() {
  let A = getSetA();
  let B = getSetB();
  show(new Set([...A].filter(x => B.has(x))));
}

function differenceSet() {
  let A = getSetA();
  let B = getSetB();
  show(new Set([...A].filter(x => !B.has(x))));
}

function symDiffSet() {
  let A = getSetA();
  let B = getSetB();
  show(new Set(
    [...A, ...B].filter(x => !(A.has(x) && B.has(x)))
  ));
}
