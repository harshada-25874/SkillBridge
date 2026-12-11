const pythonQuestions = [
  {
    id: "python1",
    question: "Which symbol is used to write a comment in Python?",
    options: ["#", "//", "/*", "<!--"],
    answer: "#"
  },
  {
    id: "python2",
    question: "Which function is used to display output in Python?",
    options: ["print()", "display()", "output()", "console.log()"],
    answer: "print()"
  },
  {
    id: "python3",
    question: "Which function is used to take input from the user?",
    options: ["input()", "read()", "scan()", "get()"],
    answer: "input()"
  },
  {
    id: "python4",
    question: "Which keyword is used to define a function?",
    options: ["def", "function", "fun", "define"],
    answer: "def"
  },
  {
    id: "python5",
    question: "Which keyword is used to create a class?",
    options: ["class", "Class", "object", "define"],
    answer: "class"
  },
  {
    id: "python6",
    question: "Which data type stores text?",
    options: ["str", "text", "char", "String"],
    answer: "str"
  },
  {
    id: "python7",
    question: "Which data type stores whole numbers?",
    options: ["int", "float", "number", "integer"],
    answer: "int"
  },
  {
    id: "python8",
    question: "Which data type stores decimal numbers?",
    options: ["float", "decimal", "double", "real"],
    answer: "float"
  },
  {
    id: "python9",
    question: "Which data type stores True or False?",
    options: ["bool", "boolean", "logical", "Boolean"],
    answer: "bool"
  },
  {
    id: "python10",
    question: "Which value represents no value in Python?",
    options: ["None", "null", "nil", "empty"],
    answer: "None"
  },

  {
    id: "python11",
    question: "Which collection stores ordered and changeable elements?",
    options: ["List", "Tuple", "Set", "Dictionary"],
    answer: "List"
  },
  {
    id: "python12",
    question: "Which collection is ordered and immutable?",
    options: ["Tuple", "List", "Set", "Dictionary"],
    answer: "Tuple"
  },
  {
    id: "python13",
    question: "Which collection stores unique elements?",
    options: ["Set", "List", "Tuple", "String"],
    answer: "Set"
  },
  {
    id: "python14",
    question: "Which collection stores key-value pairs?",
    options: ["Dictionary", "List", "Tuple", "Set"],
    answer: "Dictionary"
  },
  {
    id: "python15",
    question: "Which brackets are used to create a list?",
    options: ["[]", "{}", "()", "<>"],
    answer: "[]"
  },
  {
    id: "python16",
    question: "Which brackets are commonly used to create a tuple?",
    options: ["()", "[]", "{}", "<>"],
    answer: "()"
  },
  {
    id: "python17",
    question: "Which brackets are used to create a dictionary?",
    options: ["{}", "[]", "()", "<>"],
    answer: "{}"
  },
  {
    id: "python18",
    question: "Which method adds an element to the end of a list?",
    options: ["append()", "add()", "push()", "insertEnd()"],
    answer: "append()"
  },
  {
    id: "python19",
    question: "Which method removes and returns the last list element by default?",
    options: ["pop()", "remove()", "delete()", "discard()"],
    answer: "pop()"
  },
  {
    id: "python20",
    question: "Which method removes a specific value from a list?",
    options: ["remove()", "delete()", "discard()", "erase()"],
    answer: "remove()"
  },

  {
    id: "python21",
    question: "Which function returns the length of a collection?",
    options: ["len()", "length()", "size()", "count()"],
    answer: "len()"
  },
  {
    id: "python22",
    question: "Which function returns the largest value?",
    options: ["max()", "largest()", "maximum()", "high()"],
    answer: "max()"
  },
  {
    id: "python23",
    question: "Which function returns the smallest value?",
    options: ["min()", "smallest()", "minimum()", "low()"],
    answer: "min()"
  },
  {
    id: "python24",
    question: "Which function returns the sum of numeric elements?",
    options: ["sum()", "total()", "addAll()", "calculate()"],
    answer: "sum()"
  },
  {
    id: "python25",
    question: "Which keyword is used for a conditional statement?",
    options: ["if", "when", "condition", "check"],
    answer: "if"
  },
  {
    id: "python26",
    question: "Which keyword is used for an alternative condition?",
    options: ["elif", "elseif", "else if", "otherwise"],
    answer: "elif"
  },
  {
    id: "python27",
    question: "Which keyword executes when previous conditions are false?",
    options: ["else", "otherwise", "default", "last"],
    answer: "else"
  },
  {
    id: "python28",
    question: "Which loop is commonly used to iterate over a sequence?",
    options: ["for", "loop", "foreach", "repeat"],
    answer: "for"
  },
  {
    id: "python29",
    question: "Which loop runs while a condition is true?",
    options: ["while", "during", "until", "repeat"],
    answer: "while"
  },
  {
    id: "python30",
    question: "Which keyword stops a loop immediately?",
    options: ["break", "stop", "exit", "terminate"],
    answer: "break"
  },

  {
    id: "python31",
    question: "Which keyword skips the current loop iteration?",
    options: ["continue", "skip", "pass", "next"],
    answer: "continue"
  },
  {
    id: "python32",
    question: "Which keyword does nothing and acts as a placeholder?",
    options: ["pass", "skip", "empty", "continue"],
    answer: "pass"
  },
  {
    id: "python33",
    question: "Which function generates a sequence of numbers?",
    options: ["range()", "sequence()", "numbers()", "generate()"],
    answer: "range()"
  },
  {
    id: "python34",
    question: "What is the first index of a Python list?",
    options: ["0", "1", "-1", "None"],
    answer: "0"
  },
  {
    id: "python35",
    question: "Which operator is used for exponentiation?",
    options: ["**", "^", "^^", "//"],
    answer: "**"
  },
  {
    id: "python36",
    question: "Which operator performs floor division?",
    options: ["//", "/", "%", "div"],
    answer: "//"
  },
  {
    id: "python37",
    question: "Which operator returns the remainder?",
    options: ["%", "//", "/", "rem"],
    answer: "%"
  },
  {
    id: "python38",
    question: "Which operator is used for equality comparison?",
    options: ["==", "=", "===", "!="],
    answer: "=="
  },
  {
    id: "python39",
    question: "Which operator means 'not equal'?",
    options: ["!=", "<>", "!==", "not="],
    answer: "!="
  },
  {
    id: "python40",
    question: "Which keyword is used to combine conditions with logical AND?",
    options: ["and", "&&", "&", "AND"],
    answer: "and"
  },

  {
    id: "python41",
    question: "Which keyword represents logical OR?",
    options: ["or", "||", "|", "OR"],
    answer: "or"
  },
  {
    id: "python42",
    question: "Which keyword represents logical NOT?",
    options: ["not", "!", "~", "NOT"],
    answer: "not"
  },
  {
    id: "python43",
    question: "Which function converts a value to an integer?",
    options: ["int()", "integer()", "toInt()", "number()"],
    answer: "int()"
  },
  {
    id: "python44",
    question: "Which function converts a value to a floating-point number?",
    options: ["float()", "double()", "decimal()", "toFloat()"],
    answer: "float()"
  },
  {
    id: "python45",
    question: "Which function converts a value to a string?",
    options: ["str()", "string()", "toString()", "text()"],
    answer: "str()"
  },
  {
    id: "python46",
    question: "Which method converts text to lowercase?",
    options: ["lower()", "toLower()", "lowercase()", "downcase()"],
    answer: "lower()"
  },
  {
    id: "python47",
    question: "Which method converts text to uppercase?",
    options: ["upper()", "toUpper()", "uppercase()", "upcase()"],
    answer: "upper()"
  },
  {
    id: "python48",
    question: "Which method removes whitespace from both ends of a string?",
    options: ["strip()", "trim()", "removeSpace()", "clean()"],
    answer: "strip()"
  },
  {
    id: "python49",
    question: "Which method splits a string into a list?",
    options: ["split()", "divide()", "separate()", "break()"],
    answer: "split()"
  },
  {
    id: "python50",
    question: "Which method joins elements into a string?",
    options: ["join()", "combine()", "merge()", "concat()"],
    answer: "join()"
  },

  {
    id: "python51",
    question: "Which keyword is used to import a module?",
    options: ["import", "include", "require", "using"],
    answer: "import"
  },
  {
    id: "python52",
    question: "Which keyword is used to create an alias while importing?",
    options: ["as", "alias", "using", "with"],
    answer: "as"
  },
  {
    id: "python53",
    question: "Which block is used to handle exceptions?",
    options: ["try-except", "try-catch", "catch-finally", "handle-error"],
    answer: "try-except"
  },
  {
    id: "python54",
    question: "Which keyword manually raises an exception?",
    options: ["raise", "throw", "error", "exception"],
    answer: "raise"
  },
  {
    id: "python55",
    question: "Which keyword is used to return a value from a function?",
    options: ["return", "give", "send", "output"],
    answer: "return"
  },
  {
    id: "python56",
    question: "Which keyword is used to create an anonymous function?",
    options: ["lambda", "anonymous", "function", "def"],
    answer: "lambda"
  },
  {
    id: "python57",
    question: "Which symbol is used for list slicing?",
    options: [":", ";", ",", "|"],
    answer: ":"
  },
  {
    id: "python58",
    question: "Which keyword is used for inheritance in a class definition?",
    options: ["Parentheses", "extends", "inherits", "super"],
    answer: "Parentheses"
  },
  {
    id: "python59",
    question: "Which function is used to check the type of a value?",
    options: ["type()", "typeof()", "checkType()", "datatype()"],
    answer: "type()"
  },
  {
    id: "python60",
    question: "Which function returns the absolute value of a number?",
    options: ["abs()", "absolute()", "fabs()", "positive()"],
    answer: "abs()"
  }
];

export default pythonQuestions;