document.getElementById("check-btn").addEventListener("click", function() {
    const inputText = document.getElementById("text-input").value;

    // 1️⃣ Check if input is empty
    if (!inputText) {
        alert("Please input a value.");
        return;
    }

    // 2️⃣ Clean the text: keep letters and numbers only, lowercase
    const cleanedText = inputText
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    // 3️⃣ Reverse the cleaned text
    const reversedText = cleanedText
        .split("")
        .reverse()
        .join("");

    // 4️⃣ Check palindrome
    const result = (cleanedText === reversedText) 
        ? `${inputText} is a palindrome.` 
        : `${inputText} is not a palindrome.`;

    // 5️⃣ Show result
    document.getElementById("result").textContent = result;
});