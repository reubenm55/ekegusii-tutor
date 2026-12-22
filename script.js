
const vocabulary = [
  {
    kisii: "Bwakire",
    english: "Good morning",
    category: "Greetings"
  },
  {
    kisii: "Mbuya",
    english: "Good",
    category: "Common words"
  }
];

// Search Kikisii vocabulary
function searchVocabulary(word) {
  const query = word.toLowerCase().trim();

  return vocabulary.filter(item =>
    item.kisii.toLowerCase().includes(query) ||
    item.english.toLowerCase().includes(query)
  );
}

// Display search results in the console
console.log("Ekegusii Tutor is ready!");
console.log("Vocabulary:", vocabulary);

// Basic chatbot prototype
function tutorResponse(message) {
  const question = message.toLowerCase().trim();

  if (question.includes("hello") || question.includes("greet")) {
    return "Let's learn Kikisii greetings! We will use verified greetings from our language database.";
  }

  if (question.includes("thank")) {
    return "Let's learn how to express gratitude in Kikisii. We will add the verified translation soon.";
  }

  if (question.includes("learn")) {
    return "Welcome! Start with greetings, introductions and everyday vocabulary.";
  }

  return "That's a good question! Our Kikisii language knowledge base will help us provide an accurate answer.";
}

// Make functions available to the website
window.searchVocabulary = searchVocabulary;
window.tutorResponse = tutorResponse;
