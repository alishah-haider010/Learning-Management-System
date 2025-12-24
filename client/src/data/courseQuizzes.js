// Quiz questions mapped with course IDs
const courseQuizzes = {

  // Introduction to JavaScript course quizzes
  "605c72efb3f1c2b1f8e4e1a1": [
    {
      // Question text
      question: "What does 'let' do in JavaScript?",

      // Multiple choice options
      options: [
        "Declares a variable",
        "Defines a function",
        "Creates a loop",
        "Imports a module"
      ],

      // Correct answer
      answer: "Declares a variable",
    },
    {
      question: "Which is a JavaScript data type?",
      options: ["Float", "Boolean", "Decimal", "Character"],
      answer: "Boolean",
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "#", "<!-- -->", "/* */"],
      answer: "//",
    },
    {
      question: "What does '===' operator check in JavaScript?",
      options: ["Value only", "Type only", "Value and Type", "None"],
      answer: "Value and Type",
    },
    {
      question: "Which method converts JSON string to object?",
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
      question: "What is a Python list?",
      options: [
        "Immutable sequence",
        "Mutable collection",
        "Numeric array",
        "Sorted set"
      ],
      answer: "Mutable collection",
    },
    {
      question: "Which keyword defines a function in Python?",
      options: ["func", "define", "def", "function"],
      answer: "def",
    },
    {
      question: "Which data type is immutable in Python?",
      options: ["List", "Dictionary", "Tuple", "Set"],
      answer: "Tuple",
    },
    {
      question: "What does 'len()' function return?",
      options: [
        "Length of object",
        "Type of object",
        "Value of object",
        "None"
      ],
      answer: "Length of object",
    },
    {
      question: "Which keyword is used for exception handling?",
      options: ["catch", "try", "error", "except"],
      answer: "try",
    },
  ],

  // Cybersecurity Basics course quizzes
  "605c72efb3f1c2b1f8e4e1ae": [
    {
      question: "What does HTTPS stand for?",
      options: [
        "HyperText Transfer Protocol Secure",
        "High Transfer Protocol System",
        "Secure Web Protocol",
        "Encrypted Transfer Protocol"
      ],
      answer: "HyperText Transfer Protocol Secure",
    },
    {
      question: "Which is a common cybersecurity threat?",
      options: ["Firewall", "Phishing", "Encryption", "VPN"],
      answer: "Phishing",
    },
    {
      question: "What is the purpose of a firewall?",
      options: [
        "Block unauthorized access",
        "Encrypt data",
        "Store passwords",
        "Speed up internet"
      ],
      answer: "Block unauthorized access",
    },
    {
      question: "Which attack involves overwhelming a system with traffic?",
      options: ["Phishing", "DDoS", "SQL Injection", "Malware"],
      answer: "DDoS",
    },
    {
      question: "Which practice helps secure passwords?",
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
      question: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "JavaScript", "Python"],
      answer: "CSS",
    },
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "HyperTool Multi Language",
        "Hyper Transfer Markup Language"
      ],
      answer: "HyperText Markup Language",
    },
    {
      question: "Which tag is used to insert an image in HTML?",
      options: ["<img>", "<image>", "<src>", "<picture>"],
      answer: "<img>",
    },
    {
      question: "Which property in CSS changes text color?",
      options: ["font-color", "color", "text-style", "background"],
      answer: "color",
    },
    {
      question: "Which JavaScript method is used to select an element by ID?",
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

