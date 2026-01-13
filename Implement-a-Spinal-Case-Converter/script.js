/** 
 * Implement a Spinal Case Converter
Spinal case is a string format where all words are in lowercase and separated by hyphens. "this-is-spinal-tap" is an example of a string in spinal case.

In this lab, you will create a function that converts a given string to spinal case.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

1.You should create a function named spinalCase.
2.The spinalCase function should take a single argument, a string.
3.The spinalCase function should return the string in spinal case format. For example, if the argument is JavaScript is awesome, the function should return javascript-is-awesome.
 */



function spinalCase(str) {
  return str
    // Insert a space between lowercase and uppercase letters (for camelCase)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    // Replace spaces and underscores with hyphens
    .replace(/[\s_]+/g, '-')
    // Convert to lowercase
    .toLowerCase();
}
spinalCase("JavaScript is awesome");
// → "javascript-is-awesome"

spinalCase("ThisIsSpinalTap");
// → "this-is-spinal-tap"

spinalCase("The_Andy_Griffith_Show");
// → "the-andy-griffith-show"
