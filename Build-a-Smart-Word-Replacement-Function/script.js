/***
 *! Build a Smart Word Replacement Function
In this lab, you will create a function that performs a search and replace on the sentence using the arguments provided and then returns the new sentence.

Note: Preserve the case of the first character in the original word when you are replacing it. For example if you mean to replace the word Book with the word dog, it should be replaced as Dog

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should create a function named myReplace.
The myReplace function should take three arguments: a string, a word to be replaced, and the word to replace it with.
The myReplace function should return the new string with the replacement.
You should preserve the case of the first character in the original word when you are replacing it.
 */



function myReplace(str, before, after) {
  // before শব্দের প্রথম অক্ষর বড় হাতের কিনা চেক
  if (before[0] === before[0].toUpperCase()) {
    // after শব্দের প্রথম অক্ষর বড় করা
    after = after[0].toUpperCase() + after.slice(1);
  } else {
    // after শব্দের প্রথম অক্ষর ছোট রাখা
    after = after[0].toLowerCase() + after.slice(1);
  }

  // before কে after দিয়ে replace করা
  return str.replace(before, after);
}
myReplace("He is Sleeping on the couch", "Sleeping", "sitting");
// → "He is Sitting on the couch"

myReplace("I think we should look up there", "up", "Down");
// → "I think we should look down there"

myReplace("This has a spellngi error", "spellngi", "spelling");
// → "This has a spelling error"
