// Access required elements
const regexPattern = document.querySelector("#pattern");
const stringToTest = document.querySelector("#test-string");
const testButton = document.querySelector("#test-btn");
const testResult = document.querySelector("#result");

const caseInsensitiveFlag = document.querySelector("#i");
const globalFlag = document.querySelector("#g");

// Get selected flags
function getFlags() {
  let flags = "";
  if (caseInsensitiveFlag.checked) flags += "i";
  if (globalFlag.checked) flags += "g";
  return flags;
}

// Test button click
testButton.addEventListener("click", () => {
  const pattern = regexPattern.value;
  const text = stringToTest.innerHTML;
  const flags = getFlags();

  if (!pattern) {
    testResult.textContent = "no match";
    return;
  }

  const regex = new RegExp(pattern, flags);
  const matches = text.match(regex);

  if (matches) {
    // Show matches in #result
    testResult.textContent = matches.join(", ");

    // Highlight matches
    stringToTest.innerHTML = text.replace(regex, match => {
      return `<span class="highlight">${match}</span>`;
    });
  } else {
    // No match → do not modify test string
    testResult.textContent = "no match";
  }
});
