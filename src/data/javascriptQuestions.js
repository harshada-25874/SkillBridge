const javascriptQuestions = [
  {
    id: "js1",
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "define"],
    answer: "var"
  },
  {
    id: "js2",
    question: "Which keyword declares a block-scoped variable?",
    options: ["let", "var", "define", "variable"],
    answer: "let"
  },
  {
    id: "js3",
    question: "Which keyword is used to declare a constant?",
    options: ["const", "let", "constant", "final"],
    answer: "const"
  },
  {
    id: "js4",
    question: "Which operator checks strict equality?",
    options: ["===", "==", "=", "!="],
    answer: "==="
  },
  {
    id: "js5",
    question: "Which operator checks strict inequality?",
    options: ["!==", "!=", "==", "==="],
    answer: "!=="
  },
  {
    id: "js6",
    question: "Which symbol is used for a single-line comment?",
    options: ["//", "/*", "#", "<!--"],
    answer: "//"
  },
  {
    id: "js7",
    question: "Which symbol is used to create a multi-line comment?",
    options: ["/* */", "//", "#", "<!-- -->"],
    answer: "/* */"
  },
  {
    id: "js8",
    question: "Which function prints output to the browser console?",
    options: ["console.log()", "print()", "display()", "output()"],
    answer: "console.log()"
  },
  {
    id: "js9",
    question: "Which keyword is used to define a function?",
    options: ["function", "def", "fun", "method"],
    answer: "function"
  },
  {
    id: "js10",
    question: "Which value represents an uninitialized variable?",
    options: ["undefined", "null", "empty", "zero"],
    answer: "undefined"
  },

  {
    id: "js11",
    question: "Which value represents an intentional empty value?",
    options: ["null", "undefined", "empty", "false"],
    answer: "null"
  },
  {
    id: "js12",
    question: "Which data type stores true or false?",
    options: ["Boolean", "String", "Number", "Object"],
    answer: "Boolean"
  },
  {
    id: "js13",
    question: "Which data type stores text?",
    options: ["String", "Text", "Character", "Word"],
    answer: "String"
  },
  {
    id: "js14",
    question: "Which data type stores numeric values?",
    options: ["Number", "Integer", "Numeric", "Float"],
    answer: "Number"
  },
  {
    id: "js15",
    question: "Which operator is used for addition?",
    options: ["+", "-", "*", "/"],
    answer: "+"
  },
  {
    id: "js16",
    question: "Which operator gives the remainder?",
    options: ["%", "/", "//", "rem"],
    answer: "%"
  },
  {
    id: "js17",
    question: "Which operator is used for exponentiation?",
    options: ["**", "^", "^^", "//"],
    answer: "**"
  },
  {
    id: "js18",
    question: "Which operator represents logical AND?",
    options: ["&&", "||", "!", "&"],
    answer: "&&"
  },
  {
    id: "js19",
    question: "Which operator represents logical OR?",
    options: ["||", "&&", "!", "|"],
    answer: "||"
  },
  {
    id: "js20",
    question: "Which operator represents logical NOT?",
    options: ["!", "&&", "||", "~"],
    answer: "!"
  },

  {
    id: "js21",
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    id: "js22",
    question: "Which method removes the last element from an array?",
    options: ["pop()", "push()", "shift()", "delete()"],
    answer: "pop()"
  },
  {
    id: "js23",
    question: "Which method adds an element to the beginning of an array?",
    options: ["unshift()", "push()", "shift()", "prepend()"],
    answer: "unshift()"
  },
  {
    id: "js24",
    question: "Which method removes the first element from an array?",
    options: ["shift()", "pop()", "remove()", "delete()"],
    answer: "shift()"
  },
  {
    id: "js25",
    question: "Which property gives the number of elements in an array?",
    options: ["length", "size", "count", "total"],
    answer: "length"
  },
  {
    id: "js26",
    question: "Which method creates a new array by transforming each element?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    answer: "map()"
  },
  {
    id: "js27",
    question: "Which method creates an array containing elements that pass a condition?",
    options: ["filter()", "map()", "reduce()", "find()"],
    answer: "filter()"
  },
  {
    id: "js28",
    question: "Which method executes a function for every array element?",
    options: ["forEach()", "map()", "filter()", "each()"],
    answer: "forEach()"
  },
  {
    id: "js29",
    question: "Which method reduces an array to a single value?",
    options: ["reduce()", "map()", "filter()", "join()"],
    answer: "reduce()"
  },
  {
    id: "js30",
    question: "Which method joins array elements into a string?",
    options: ["join()", "split()", "concat()", "merge()"],
    answer: "join()"
  },

  {
    id: "js31",
    question: "Which method converts a string into an array?",
    options: ["split()", "join()", "array()", "convert()"],
    answer: "split()"
  },
  {
    id: "js32",
    question: "Which method converts text to uppercase?",
    options: ["toUpperCase()", "upper()", "uppercase()", "toUpper()"],
    answer: "toUpperCase()"
  },
  {
    id: "js33",
    question: "Which method converts text to lowercase?",
    options: ["toLowerCase()", "lower()", "lowercase()", "toLower()"],
    answer: "toLowerCase()"
  },
  {
    id: "js34",
    question: "Which method removes whitespace from both ends of a string?",
    options: ["trim()", "strip()", "removeSpace()", "clean()"],
    answer: "trim()"
  },
  {
    id: "js35",
    question: "Which method checks whether a string contains a value?",
    options: ["includes()", "contains()", "has()", "find()"],
    answer: "includes()"
  },
  {
    id: "js36",
    question: "Which method finds the position of a substring?",
    options: ["indexOf()", "find()", "position()", "searchAt()"],
    answer: "indexOf()"
  },
  {
    id: "js37",
    question: "Which method replaces text in a string?",
    options: ["replace()", "change()", "modify()", "swap()"],
    answer: "replace()"
  },
  {
    id: "js38",
    question: "Which method returns part of a string?",
    options: ["slice()", "part()", "cut()", "substringOnly()"],
    answer: "slice()"
  },
  {
    id: "js39",
    question: "Which method concatenates strings?",
    options: ["concat()", "joinString()", "merge()", "combine()"],
    answer: "concat()"
  },
  {
    id: "js40",
    question: "Which operator can concatenate strings?",
    options: ["+", "&", ".", "*"],
    answer: "+"
  },

  {
    id: "js41",
    question: "Which object represents the HTML document?",
    options: ["document", "window", "browser", "page"],
    answer: "document"
  },
  {
    id: "js42",
    question: "Which method selects an element by its ID?",
    options: ["getElementById()", "getById()", "selectId()", "queryId()"],
    answer: "getElementById()"
  },
  {
    id: "js43",
    question: "Which method selects the first matching CSS selector?",
    options: ["querySelector()", "querySelectorAll()", "select()", "find()"],
    answer: "querySelector()"
  },
  {
    id: "js44",
    question: "Which method selects all matching CSS selectors?",
    options: ["querySelectorAll()", "querySelector()", "selectAll()", "findAll()"],
    answer: "querySelectorAll()"
  },
  {
    id: "js45",
    question: "Which property changes HTML content?",
    options: ["innerHTML", "htmlContent", "contentHTML", "innerTextHTML"],
    answer: "innerHTML"
  },
  {
    id: "js46",
    question: "Which property changes plain text content?",
    options: ["textContent", "innerHTML", "plainText", "textHTML"],
    answer: "textContent"
  },
  {
    id: "js47",
    question: "Which method creates a new HTML element?",
    options: ["createElement()", "newElement()", "makeElement()", "createHTML()"],
    answer: "createElement()"
  },
  {
    id: "js48",
    question: "Which method adds an event listener?",
    options: ["addEventListener()", "addEvent()", "listen()", "onEvent()"],
    answer: "addEventListener()"
  },
  {
    id: "js49",
    question: "Which event occurs when an element is clicked?",
    options: ["click", "press", "select", "button"],
    answer: "click"
  },
  {
    id: "js50",
    question: "Which method removes an event listener?",
    options: [
      "removeEventListener()",
      "deleteEvent()",
      "removeEvent()",
      "detachEventOnly()"
    ],
    answer: "removeEventListener()"
  },

  {
    id: "js51",
    question: "Which keyword refers to the current object?",
    options: ["this", "self", "current", "object"],
    answer: "this"
  },
  {
    id: "js52",
    question: "Which keyword is used to throw an exception?",
    options: ["throw", "throws", "error", "raise"],
    answer: "throw"
  },
  {
    id: "js53",
    question: "Which block handles an exception?",
    options: ["catch", "handle", "except", "error"],
    answer: "catch"
  },
  {
    id: "js54",
    question: "Which block executes whether an exception occurs or not?",
    options: ["finally", "always", "default", "last"],
    answer: "finally"
  },
  {
    id: "js55",
    question: "Which keyword creates an asynchronous function?",
    options: ["async", "await", "promise", "future"],
    answer: "async"
  },
  {
    id: "js56",
    question: "Which keyword waits for a Promise?",
    options: ["await", "wait", "pause", "async"],
    answer: "await"
  },
  {
    id: "js57",
    question: "Which function is commonly used to make HTTP requests?",
    options: ["fetch()", "request()", "http()", "getURL()"],
    answer: "fetch()"
  },
  {
    id: "js58",
    question: "Which object stores key-value pairs?",
    options: ["Object", "Array", "String", "Number"],
    answer: "Object"
  },
  {
    id: "js59",
    question: "Which collection stores only unique values?",
    options: ["Set", "Array", "Object", "List"],
    answer: "Set"
  },
  {
    id: "js60",
    question: "Which collection stores key-value pairs and preserves insertion order?",
    options: ["Map", "Set", "Array", "Tuple"],
    answer: "Map"
  }
];

export default javascriptQuestions;