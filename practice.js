function fizzBuzz(n) { // function named fizzBuzz where you pass in n (a number)
  // check if number is good (1–99 only)
  if (typeof n !== "number" || n <= 0 || n >= 100 || !Number.isInteger(n)) {
    console.log("Error"); // say error if bad number
    return; // stop here
  }

  // count from 1 up to n
  for (let i = 1; i <= n; i++) {

    // both 3 and 5 → FizzBuzz
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    }

    // only 3 → Fizz
    else if (i % 3 === 0) {
      console.log("Fizz");
    }

    // only 5 → Buzz
    else if (i % 5 === 0) {
      console.log("Buzz");
    }

    // anything else → number
    else {
      console.log(i);
    }
  }
}

// call function
fizzBuzz(15);

function letterOccurrence(word) {
  // Check that input is a string with only letters
  if (typeof word !== "string" || !/^[a-zA-Z]+$/.test(word)) {
    console.log("Error");
    return;
  }

  // Convert to lowercase for consistency
  word = word.toLowerCase();

  // Create object to count letters
  const counts = {};

  // Loop through each letter and count it
  for (let char of word) {
    counts[char] = (counts[char] || 0) + 1;
  }

  // Build the output string (letter:count)
  let result = "";
  for (let letter in counts) {
    result += letter + ":" + counts[letter] + ",";
  }

  // Remove last comma for clean output
  result = result.slice(0, -1);

  // Print result
  console.log(result);
}

// Short alias for quicker use
function lo(word) {
  letterOccurrence(word);
}

// call both original and alias functions
letterOccurrence("Bannana");
lo("Hello");