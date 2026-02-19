type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };
function area(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * Math.pow(shape.radius, 2);
    case "square":
      return Math.pow(shape.side, 2);
    case "rectangle":
      return shape.width * shape.height;
    default:
      throw new Error("no such shape");
  }
}

const sh1: Shape = {
  kind: "rectangle",
  width: 5,
  height: 10,
};

console.log(area(sh1));
