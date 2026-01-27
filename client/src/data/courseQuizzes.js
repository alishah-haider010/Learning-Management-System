// Quiz questions mapped with course IDs
const courseQuizzes = {

  // Introduction to JavaScript course quizzes
  "605c72efb3f1c2b1f8e4e1a1": [
    {
      // Question text
      question: " 1. What does 'let' do in JavaScript?",

      // Multiple choice options
      options: [
        "Declares a variable",
        "Defines a function",
        "Creates a loop",
        "Imports a module"
      ],

      // Correct answer
      answer: " 2. Declares a variable",
    },
    {
      question: " 3. Which is a JavaScript data type?",
      options: ["Float", "Boolean", "Decimal", "Character"],
      answer: "Boolean",
    },
    {
      question: " 4. Which symbol is used for comments in JavaScript?",
      options: ["//", "#", "<!-- -->", "/* */"],
      answer: "//",
    },
    {
      question: " 5. What does '===' operator check in JavaScript?",
      options: ["Value only", "Type only", "Value and Type", "None"],
      answer: "Value and Type",
    },
    {
      question: " 6. Which method converts JSON string to object?",
      options: [
        "JSON.parse()",
        "JSON.stringify()",
        "toObject()",
        "parseJSON()"
      ],
      answer: "JSON.parse()",
    },
  ],

  // Advanced Python Programming course quizzes
  "675ac1512100b91a6d9b8b24": [
    {
      question: " 1. What is a Python list?",
      options: [
        "Immutable sequence",
        "Mutable collection",
        "Numeric array",
        "Sorted set"
      ],
      answer: "Mutable collection",
    },
    {
      question: " 2. Which keyword defines a function in Python?",
      options: ["func", "define", "def", "function"],
      answer: "def",
    },
    {
      question: " 3. Which data type is immutable in Python?",
      options: ["List", "Dictionary", "Tuple", "Set"],
      answer: "Tuple",
    },
    {
      question: " 4. What does 'len()' function return?",
      options: [
        "Length of object",
        "Type of object",
        "Value of object",
        "None"
      ],
      answer: "Length of object",
    },
    {
      question: " 5. Which keyword is used for exception handling?",
      options: ["catch", "try", "error", "except"],
      answer: "try",
    },
  ],

  // Cybersecurity Basics course quizzes
  "605c72efb3f1c2b1f8e4e1ae": [
    {
      question: " 1. What does HTTPS stand for?",
      options: [
        "HyperText Transfer Protocol Secure",
        "High Transfer Protocol System",
        "Secure Web Protocol",
        "Encrypted Transfer Protocol"
      ],
      answer: "HyperText Transfer Protocol Secure",
    },
    {
      question: " 2. Which is a common cybersecurity threat?",
      options: ["Firewall", "Phishing", "Encryption", "VPN"],
      answer: "Phishing",
    },
    {
      question: " 3. What is the purpose of a firewall?",
      options: [
        "Block unauthorized access",
        "Encrypt data",
        "Store passwords",
        "Speed up internet"
      ],
      answer: "Block unauthorized access",
    },
    {
      question: " 4. Which attack involves overwhelming a system with traffic?",
      options: ["Phishing", "DDoS", "SQL Injection", "Malware"],
      answer: "DDoS",
    },
    {
      question: " 5. Which practice helps secure passwords?",
      options: [
        "Using strong unique passwords",
        "Writing them on paper",
        "Sharing with friends",
        "Using '123456'"
      ],
      answer: "Using strong unique passwords",
    },
  ],

  // Web Development Bootcamp course quizzes
  "605c72efb3f1c2b1f8e4e1a7": [
    {
      question: " 1. Which language is used for styling web pages?",
      options: ["HTML", "CSS", "JavaScript", "Python"],
      answer: "CSS",
    },
    {
      question: " 2. What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "HyperTool Multi Language",
        "Hyper Transfer Markup Language"
      ],
      answer: " 3. HyperText Markup Language",
    },
    {
      question: "Which tag is used to insert an image in HTML?",
      options: ["<img>", "<image>", "<src>", "<picture>"],
      answer: "<img>",
    },
    {
      question: " 4. Which property in CSS changes text color?",
      options: ["font-color", "color", "text-style", "background"],
      answer: "color",
    },
    {
      question: " 5. Which JavaScript method is used to select an element by ID?",
      options: [
        "getElementById()",
        "querySelector()",
        "getElement()",
        "selectById()"
      ],
      answer: "getElementById()",
    },
  ],
};

// Export quiz data
export default courseQuizzes;

