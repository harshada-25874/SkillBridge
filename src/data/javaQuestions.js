const javaQuestions = [
  {
    id: "java1",
    question: "Which keyword is used to create a class in Java?",
    options: ["class", "Class", "create", "object"],
    answer: "class"
  },
  {
    id: "java2",
    question: "Which method is the entry point of a Java program?",
    options: ["main()", "start()", "run()", "execute()"],
    answer: "main()"
  },
  {
    id: "java3",
    question: "Which keyword is used to create an object?",
    options: ["new", "create", "object", "make"],
    answer: "new"
  },
  {
    id: "java4",
    question: "Which data type stores whole numbers?",
    options: ["int", "float", "char", "boolean"],
    answer: "int"
  },
  {
    id: "java5",
    question: "Which data type stores decimal numbers?",
    options: ["float", "int", "char", "boolean"],
    answer: "float"
  },
  {
    id: "java6",
    question: "Which data type stores a single character?",
    options: ["char", "String", "character", "text"],
    answer: "char"
  },
  {
    id: "java7",
    question: "Which data type stores true or false?",
    options: ["boolean", "bool", "BooleanValue", "logical"],
    answer: "boolean"
  },
  {
    id: "java8",
    question: "Which keyword is used to inherit a class?",
    options: ["extends", "inherits", "implements", "super"],
    answer: "extends"
  },
  {
    id: "java9",
    question: "Which keyword is used to implement an interface?",
    options: ["implements", "extends", "interface", "inherits"],
    answer: "implements"
  },
  {
    id: "java10",
    question: "Which keyword refers to the current object?",
    options: ["this", "self", "current", "object"],
    answer: "this"
  },

  {
    id: "java11",
    question: "Which keyword refers to the parent class?",
    options: ["super", "parent", "base", "this"],
    answer: "super"
  },
  {
    id: "java12",
    question: "Which keyword prevents a class from being inherited?",
    options: ["final", "static", "private", "sealed"],
    answer: "final"
  },
  {
    id: "java13",
    question: "Which keyword is used to create a constant variable?",
    options: ["final", "const", "static", "constant"],
    answer: "final"
  },
  {
    id: "java14",
    question: "Which access modifier provides the widest access?",
    options: ["public", "private", "protected", "default"],
    answer: "public"
  },
  {
    id: "java15",
    question: "Which access modifier provides access only within the same class?",
    options: ["private", "public", "protected", "default"],
    answer: "private"
  },
  {
    id: "java16",
    question: "Which access modifier allows access in the same package and subclasses?",
    options: ["protected", "private", "public", "default"],
    answer: "protected"
  },
  {
    id: "java17",
    question: "Which keyword is used for a class-level variable or method?",
    options: ["static", "class", "global", "shared"],
    answer: "static"
  },
  {
    id: "java18",
    question: "What is the default value of an int instance variable?",
    options: ["0", "1", "null", "undefined"],
    answer: "0"
  },
  {
    id: "java19",
    question: "What is the default value of a boolean instance variable?",
    options: ["false", "true", "0", "null"],
    answer: "false"
  },
  {
    id: "java20",
    question: "What is the default value of an object reference?",
    options: ["null", "0", "false", "undefined"],
    answer: "null"
  },

  {
    id: "java21",
    question: "Which concept hides internal implementation details?",
    options: ["Abstraction", "Inheritance", "Polymorphism", "Compilation"],
    answer: "Abstraction"
  },
  {
    id: "java22",
    question: "Which concept bundles data and methods together?",
    options: ["Encapsulation", "Inheritance", "Abstraction", "Overloading"],
    answer: "Encapsulation"
  },
  {
    id: "java23",
    question: "Which OOP concept allows one class to acquire properties of another?",
    options: ["Inheritance", "Encapsulation", "Abstraction", "Casting"],
    answer: "Inheritance"
  },
  {
    id: "java24",
    question: "Which OOP concept allows the same method name to have different behavior?",
    options: ["Polymorphism", "Encapsulation", "Inheritance", "Abstraction"],
    answer: "Polymorphism"
  },
  {
    id: "java25",
    question: "What is method overloading?",
    options: [
      "Same method name with different parameters",
      "Same method with same parameters",
      "Different class names",
      "Overriding a variable"
    ],
    answer: "Same method name with different parameters"
  },
  {
    id: "java26",
    question: "What is method overriding?",
    options: [
      "Subclass provides its own version of a parent method",
      "Creating two methods in one class",
      "Changing a variable",
      "Creating a constructor"
    ],
    answer: "Subclass provides its own version of a parent method"
  },
  {
    id: "java27",
    question: "Which keyword is used to define an interface?",
    options: ["interface", "Interface", "implements", "abstract"],
    answer: "interface"
  },
  {
    id: "java28",
    question: "Can a Java class implement multiple interfaces?",
    options: ["Yes", "No", "Only two", "Only three"],
    answer: "Yes"
  },
  {
    id: "java29",
    question: "Can Java support multiple inheritance using classes?",
    options: ["No", "Yes", "Only with final classes", "Only with abstract classes"],
    answer: "No"
  },
  {
    id: "java30",
    question: "Which keyword is used to declare an abstract class?",
    options: ["abstract", "interface", "virtual", "extends"],
    answer: "abstract"
  },

  {
    id: "java31",
    question: "Which keyword is used to handle exceptions?",
    options: ["try", "check", "handle", "exception"],
    answer: "try"
  },
  {
    id: "java32",
    question: "Which block handles an exception?",
    options: ["catch", "handle", "except", "error"],
    answer: "catch"
  },
  {
    id: "java33",
    question: "Which block always executes after try/catch?",
    options: ["finally", "final", "default", "complete"],
    answer: "finally"
  },
  {
    id: "java34",
    question: "Which keyword is used to explicitly throw an exception?",
    options: ["throw", "throws", "exception", "raise"],
    answer: "throw"
  },
  {
    id: "java35",
    question: "Which keyword declares exceptions that a method may throw?",
    options: ["throws", "throw", "exception", "catch"],
    answer: "throws"
  },
  {
    id: "java36",
    question: "Which class is the parent of all Java classes?",
    options: ["Object", "Class", "Main", "Parent"],
    answer: "Object"
  },
  {
    id: "java37",
    question: "Which package contains Scanner?",
    options: ["java.util", "java.io", "java.lang", "java.scan"],
    answer: "java.util"
  },
  {
    id: "java38",
    question: "Which class is commonly used to take input from the keyboard?",
    options: ["Scanner", "Input", "Reader", "Keyboard"],
    answer: "Scanner"
  },
  {
    id: "java39",
    question: "Which package is automatically imported in Java?",
    options: ["java.lang", "java.util", "java.io", "java.net"],
    answer: "java.lang"
  },
  {
    id: "java40",
    question: "Which keyword is used to import a package or class?",
    options: ["import", "include", "using", "package"],
    answer: "import"
  },

  {
    id: "java41",
    question: "Which keyword declares a package?",
    options: ["package", "import", "namespace", "module"],
    answer: "package"
  },
  {
    id: "java42",
    question: "Which collection does not allow duplicate elements?",
    options: ["Set", "List", "ArrayList", "LinkedList"],
    answer: "Set"
  },
  {
    id: "java43",
    question: "Which collection allows duplicate elements and maintains order?",
    options: ["List", "Set", "Map", "TreeSet"],
    answer: "List"
  },
  {
    id: "java44",
    question: "Which collection stores key-value pairs?",
    options: ["Map", "List", "Set", "Queue"],
    answer: "Map"
  },
  {
    id: "java45",
    question: "Which class implements the List interface using a dynamic array?",
    options: ["ArrayList", "HashSet", "HashMap", "TreeSet"],
    answer: "ArrayList"
  },
  {
    id: "java46",
    question: "Which class implements List using a doubly linked list?",
    options: ["LinkedList", "ArrayList", "HashMap", "TreeMap"],
    answer: "LinkedList"
  },
  {
    id: "java47",
    question: "Which class implements the Set interface using hashing?",
    options: ["HashSet", "HashMap", "ArrayList", "LinkedList"],
    answer: "HashSet"
  },
  {
    id: "java48",
    question: "Which class stores key-value pairs using hashing?",
    options: ["HashMap", "HashSet", "ArrayList", "LinkedList"],
    answer: "HashMap"
  },
  {
    id: "java49",
    question: "Which method adds an element to an ArrayList?",
    options: ["add()", "insert()", "push()", "append()"],
    answer: "add()"
  },
  {
    id: "java50",
    question: "Which method returns the size of an ArrayList?",
    options: ["size()", "length()", "count()", "capacity()"],
    answer: "size()"
  },

  {
    id: "java51",
    question: "Which class is used for mutable strings?",
    options: ["StringBuilder", "String", "Character", "StringBufferOnly"],
    answer: "StringBuilder"
  },
  {
    id: "java52",
    question: "Which class is used for immutable strings?",
    options: ["String", "StringBuilder", "StringBuffer", "Text"],
    answer: "String"
  },
  {
    id: "java53",
    question: "Which operator compares primitive values?",
    options: ["==", "=", "equals", "compare"],
    answer: "=="
  },
  {
    id: "java54",
    question: "Which method compares the contents of two strings?",
    options: ["equals()", "==", "compare()", "same()"],
    answer: "equals()"
  },
  {
    id: "java55",
    question: "Which keyword is used to create a constructor?",
    options: ["No special keyword", "constructor", "new", "init"],
    answer: "No special keyword"
  },
  {
    id: "java56",
    question: "What is the name of a constructor?",
    options: [
      "Same as the class",
      "Same as the method",
      "main",
      "constructor"
    ],
    answer: "Same as the class"
  },
  {
    id: "java57",
    question: "Does a constructor have a return type?",
    options: ["No", "Yes", "Only void", "Only int"],
    answer: "No"
  },
  {
    id: "java58",
    question: "Which JVM component executes Java bytecode?",
    options: ["Execution Engine", "Compiler", "Source Code", "JDK"],
    answer: "Execution Engine"
  },
  {
    id: "java59",
    question: "What is the extension of a Java source file?",
    options: [".java", ".class", ".js", ".jav"],
    answer: ".java"
  },
  {
    id: "java60",
    question: "What is the extension of compiled Java bytecode?",
    options: [".class", ".java", ".byte", ".exe"],
    answer: ".class"
  }
];

export default javaQuestions;