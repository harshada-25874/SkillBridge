const cppQuestions = [
  {
    id: "cpp1",
    question: "What does C++ stand for?",
    options: [
      "C Plus Plus",
      "Computer Plus Plus",
      "C Programming Plus",
      "Central Programming"
    ],
    answer: "C Plus Plus"
  },
  {
    id: "cpp2",
    question: "Who developed C++?",
    options: [
      "Bjarne Stroustrup",
      "Dennis Ritchie",
      "James Gosling",
      "Guido van Rossum"
    ],
    answer: "Bjarne Stroustrup"
  },
  {
    id: "cpp3",
    question: "Which header is commonly used for input and output in C++?",
    options: ["iostream", "stdio", "input", "stream"],
    answer: "iostream"
  },
  {
    id: "cpp4",
    question: "Which object is used for standard output?",
    options: ["cout", "cin", "print", "output"],
    answer: "cout"
  },
  {
    id: "cpp5",
    question: "Which object is used for standard input?",
    options: ["cin", "cout", "input", "read"],
    answer: "cin"
  },
  {
    id: "cpp6",
    question: "Which operator is used with cout?",
    options: ["<<", ">>", "->", "::"],
    answer: "<<"
  },
  {
    id: "cpp7",
    question: "Which operator is used with cin?",
    options: [">>", "<<", "->", "::"],
    answer: ">>"
  },
  {
    id: "cpp8",
    question: "Which symbol is used to end a C++ statement?",
    options: [";", ":", ".", ","],
    answer: ";"
  },
  {
    id: "cpp9",
    question: "Which function is the entry point of a C++ program?",
    options: ["main()", "start()", "run()", "execute()"],
    answer: "main()"
  },
  {
    id: "cpp10",
    question: "Which keyword is used to declare a constant variable?",
    options: ["const", "constant", "fixed", "final"],
    answer: "const"
  },

  {
    id: "cpp11",
    question: "Which data type is used to store whole numbers?",
    options: ["int", "float", "char", "double"],
    answer: "int"
  },
  {
    id: "cpp12",
    question: "Which data type stores a single character?",
    options: ["char", "string", "character", "text"],
    answer: "char"
  },
  {
    id: "cpp13",
    question: "Which data type is used for true or false values?",
    options: ["bool", "boolean", "logical", "bit"],
    answer: "bool"
  },
  {
    id: "cpp14",
    question: "Which data type is commonly used for decimal numbers?",
    options: ["float", "int", "char", "bool"],
    answer: "float"
  },
  {
    id: "cpp15",
    question: "Which data type provides more precision than float?",
    options: ["double", "long", "decimal", "precise"],
    answer: "double"
  },
  {
    id: "cpp16",
    question: "Which keyword is used to create a variable dynamically?",
    options: ["new", "malloc", "dynamic", "create"],
    answer: "new"
  },
  {
    id: "cpp17",
    question: "Which keyword releases memory allocated using new?",
    options: ["delete", "free", "remove", "release"],
    answer: "delete"
  },
  {
    id: "cpp18",
    question: "Which operator is used to access a member through a pointer?",
    options: ["->", ".", "::", "&"],
    answer: "->"
  },
  {
    id: "cpp19",
    question: "Which operator is used to access a normal object's member?",
    options: [".", "->", "::", "&"],
    answer: "."
  },
  {
    id: "cpp20",
    question: "Which operator gives the memory address of a variable?",
    options: ["&", "*", "%", "#"],
    answer: "&"
  },

  {
    id: "cpp21",
    question: "Which operator is used to dereference a pointer?",
    options: ["*", "&", "->", "%"],
    answer: "*"
  },
  {
    id: "cpp22",
    question: "What is a pointer?",
    options: [
      "A variable that stores an address",
      "A variable that stores only strings",
      "A function",
      "A class"
    ],
    answer: "A variable that stores an address"
  },
  {
    id: "cpp23",
    question: "Which keyword is used to define a class?",
    options: ["class", "Class", "object", "structural"],
    answer: "class"
  },
  {
    id: "cpp24",
    question: "Which keyword is used to create an object?",
    options: ["No special keyword is required", "object", "newObject", "instance"],
    answer: "No special keyword is required"
  },
  {
    id: "cpp25",
    question: "Which access specifier makes members accessible from anywhere?",
    options: ["public", "private", "protected", "global"],
    answer: "public"
  },
  {
    id: "cpp26",
    question: "Which access specifier restricts members to the class?",
    options: ["private", "public", "protected", "local"],
    answer: "private"
  },
  {
    id: "cpp27",
    question: "Which access specifier allows access within the class and derived classes?",
    options: ["protected", "private", "public", "derived"],
    answer: "protected"
  },
  {
    id: "cpp28",
    question: "What is encapsulation?",
    options: [
      "Combining data and methods into a single unit",
      "Creating multiple classes",
      "Deleting objects",
      "Copying a program"
    ],
    answer: "Combining data and methods into a single unit"
  },
  {
    id: "cpp29",
    question: "What is inheritance?",
    options: [
      "Acquiring properties and behavior from another class",
      "Deleting a class",
      "Creating variables",
      "Hiding all methods"
    ],
    answer: "Acquiring properties and behavior from another class"
  },
  {
    id: "cpp30",
    question: "What is polymorphism?",
    options: [
      "One interface with different forms",
      "One variable only",
      "Memory allocation",
      "Data hiding"
    ],
    answer: "One interface with different forms"
  },

  {
    id: "cpp31",
    question: "What is abstraction?",
    options: [
      "Showing essential details while hiding implementation",
      "Copying objects",
      "Creating arrays",
      "Deleting data"
    ],
    answer: "Showing essential details while hiding implementation"
  },
  {
    id: "cpp32",
    question: "What is a constructor?",
    options: [
      "A special function called when an object is created",
      "A normal variable",
      "A destructor",
      "A pointer"
    ],
    answer: "A special function called when an object is created"
  },
  {
    id: "cpp33",
    question: "What is a destructor?",
    options: [
      "A special function called when an object is destroyed",
      "A function that creates objects",
      "A constructor with parameters",
      "A variable"
    ],
    answer: "A special function called when an object is destroyed"
  },
  {
    id: "cpp34",
    question: "What symbol is used before a destructor's class name?",
    options: ["~", "#", "!", "$"],
    answer: "~"
  },
  {
    id: "cpp35",
    question: "Can a constructor have a return type?",
    options: ["No", "Yes", "Only int", "Only void"],
    answer: "No"
  },
  {
    id: "cpp36",
    question: "Can constructors be overloaded?",
    options: ["Yes", "No", "Only once", "Only in inheritance"],
    answer: "Yes"
  },
  {
    id: "cpp37",
    question: "Which feature allows multiple functions with the same name but different parameters?",
    options: [
      "Function overloading",
      "Function overriding",
      "Inheritance",
      "Encapsulation"
    ],
    answer: "Function overloading"
  },
  {
    id: "cpp38",
    question: "Which keyword refers to the current object?",
    options: ["this", "self", "current", "object"],
    answer: "this"
  },
  {
    id: "cpp39",
    question: "Which keyword is used to define a virtual function?",
    options: ["virtual", "dynamic", "override", "runtime"],
    answer: "virtual"
  },
  {
    id: "cpp40",
    question: "Which keyword explicitly indicates that a derived method overrides a base method?",
    options: ["override", "virtual", "extends", "replace"],
    answer: "override"
  },

  {
    id: "cpp41",
    question: "Which inheritance has one base class and one derived class?",
    options: [
      "Single inheritance",
      "Multiple inheritance",
      "Multilevel inheritance",
      "Hybrid inheritance"
    ],
    answer: "Single inheritance"
  },
  {
    id: "cpp42",
    question: "Which inheritance involves more than one base class?",
    options: [
      "Multiple inheritance",
      "Single inheritance",
      "Multilevel inheritance",
      "Hierarchical inheritance"
    ],
    answer: "Multiple inheritance"
  },
  {
    id: "cpp43",
    question: "Which inheritance forms a chain of derived classes?",
    options: [
      "Multilevel inheritance",
      "Multiple inheritance",
      "Single inheritance",
      "Hybrid inheritance"
    ],
    answer: "Multilevel inheritance"
  },
  {
    id: "cpp44",
    question: "Which inheritance has multiple derived classes from one base class?",
    options: [
      "Hierarchical inheritance",
      "Multiple inheritance",
      "Multilevel inheritance",
      "Single inheritance"
    ],
    answer: "Hierarchical inheritance"
  },
  {
    id: "cpp45",
    question: "Which keyword is used to define a structure?",
    options: ["struct", "structure", "record", "object"],
    answer: "struct"
  },
  {
    id: "cpp46",
    question: "What is the default access specifier in a C++ class?",
    options: ["private", "public", "protected", "internal"],
    answer: "private"
  },
  {
    id: "cpp47",
    question: "What is the default access specifier in a C++ struct?",
    options: ["public", "private", "protected", "internal"],
    answer: "public"
  },
  {
    id: "cpp48",
    question: "Which keyword can be used to define an alias for a type?",
    options: ["using", "alias", "typedefine", "rename"],
    answer: "using"
  },
  {
    id: "cpp49",
    question: "Which older keyword is also used to create a type alias?",
    options: ["typedef", "typealias", "alias", "define"],
    answer: "typedef"
  },
  {
    id: "cpp50",
    question: "Which namespace contains cout and cin?",
    options: ["std", "cpp", "iostream", "main"],
    answer: "std"
  },

  {
    id: "cpp51",
    question: "Which container stores elements in contiguous memory?",
    options: ["vector", "list", "set", "map"],
    answer: "vector"
  },
  {
    id: "cpp52",
    question: "Which STL container follows LIFO?",
    options: ["stack", "queue", "vector", "set"],
    answer: "stack"
  },
  {
    id: "cpp53",
    question: "Which STL container follows FIFO?",
    options: ["queue", "stack", "set", "map"],
    answer: "queue"
  },
  {
    id: "cpp54",
    question: "Which container stores unique sorted elements?",
    options: ["set", "vector", "list", "queue"],
    answer: "set"
  },
  {
    id: "cpp55",
    question: "Which container stores key-value pairs with unique keys?",
    options: ["map", "set", "vector", "stack"],
    answer: "map"
  },
  {
    id: "cpp56",
    question: "Which header is commonly used for vector?",
    options: ["<vector>", "<array>", "<list>", "<container>"],
    answer: "<vector>"
  },
  {
    id: "cpp57",
    question: "Which STL algorithm is commonly used to sort a range?",
    options: ["sort()", "order()", "arrange()", "sorting()"],
    answer: "sort()"
  },
  {
    id: "cpp58",
    question: "Which keyword is used to handle exceptions?",
    options: ["try", "catch", "throw", "All of these"],
    answer: "All of these"
  },
  {
    id: "cpp59",
    question: "Which keyword is used to generate an exception?",
    options: ["throw", "throws", "exception", "raise"],
    answer: "throw"
  },
  {
    id: "cpp60",
    question: "Which keyword is used to catch an exception?",
    options: ["catch", "handle", "except", "receive"],
    answer: "catch"
  }
];

export default cppQuestions;