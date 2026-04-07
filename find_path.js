var obj = {
  a: {
    b: {
      c: 12,
      j: false,
    },
    k: null,
  },
};

const findPath = (object, path) => {

  const keys = path.split(".");
  let current = object;

  for (let key of keys) {
    if (current == null || !(key in current)) {
      return undefined;
    }

    current = current[key];
  }


  return current;
};

console.log(findPath(obj, "a.b.c")); 
console.log(findPath(obj, "a.b")); 
console.log(findPath(obj, "a.b.d")); 
console.log(findPath(obj, "a.c")); 
console.log(findPath(obj, "a.b.c.d")); 
console.log(findPath(obj, "a.b.c.d.e")); 
console.log(findPath(obj, "a.b.j")); 
console.log(findPath(obj, "a.b.j.k")); 
console.log(findPath(obj, "a.k"));