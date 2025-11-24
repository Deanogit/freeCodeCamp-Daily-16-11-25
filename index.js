// Rectangle Count
// Given two positive integers representing the width and height of a rectangle, determine how many rectangles can fit in the given one.

// Only count rectangles with integer width and height.
// For example, given 1 and 3, return 6. Three 1x1 rectangles, two 1x2 rectangles, and one 1x3 rectangle.

function countRectangles(width, height) {
  let x = width * height;
  let y = width * height;
  let result = x + y;
  return result;
  // is it something to do with mod large area?
  //// take the argument 1 & 3,
  // find 1x1, 1x1, 1x1,
  // find 2x1, 2x1,
  // find 3x1,
  // total 6,
  //// take the argument 2 & 3
  // 1x1, 1x1, 1x1, 1x1, 1x1, 1x1,
  // 2x1, 2x1, 2x1, 2x1,
  // 3x1, 3x1, 3x1, 3x1,
  // 3x2, 3x2,
  // total 18,
}
