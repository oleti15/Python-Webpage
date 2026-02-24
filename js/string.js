function show(s) {
  output.innerText = "Result: " + s;
}

function upperStr() {
  show(input.value.toUpperCase());
}

function lowerStr() {
  show(input.value.toLowerCase());
}

function reverseStr() {
  show(input.value.split("").reverse().join(""));
}

function lengthStr() {
  output.innerText = "Length: " + input.value.length;
}

function countStr() {
  let c = input.value.split(value.value).length - 1;
  output.innerText = "Count: " + c;
}

function replaceStr() {
  show(input.value.replace(value.value, ""));
}

function sliceStr() {
  show(input.value.slice(0, 3));
}

function clearStr() {
  show("");
}
