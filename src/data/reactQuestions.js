const reactQuestions = [
  {
    id: "react1",
    question: "What is React?",
    options: [
      "A JavaScript library for building user interfaces",
      "A database",
      "A programming language",
      "A CSS framework"
    ],
    answer: "A JavaScript library for building user interfaces"
  },
  {
    id: "react2",
    question: "Who originally developed React?",
    options: ["Facebook", "Google", "Microsoft", "Amazon"],
    answer: "Facebook"
  },
  {
    id: "react3",
    question: "Which language is mainly used with React?",
    options: ["JavaScript", "Java", "Python", "C++"],
    answer: "JavaScript"
  },
  {
    id: "react4",
    question: "Which command creates a React application using Vite?",
    options: [
      "npm create vite@latest",
      "npm create react-app",
      "react new",
      "npm install react-app"
    ],
    answer: "npm create vite@latest"
  },
  {
    id: "react5",
    question: "Which file commonly contains the main React component in a Vite project?",
    options: ["App.jsx", "index.html", "main.css", "package.json"],
    answer: "App.jsx"
  },
  {
    id: "react6",
    question: "What is JSX?",
    options: [
      "JavaScript XML syntax",
      "A database language",
      "A CSS preprocessor",
      "A JavaScript compiler"
    ],
    answer: "JavaScript XML syntax"
  },
  {
    id: "react7",
    question: "Which syntax is used to embed JavaScript expressions inside JSX?",
    options: ["{}", "[]", "()", "<>"],
    answer: "{}"
  },
  {
    id: "react8",
    question: "What is a React component?",
    options: [
      "A reusable piece of UI",
      "A database table",
      "A CSS property",
      "A server"
    ],
    answer: "A reusable piece of UI"
  },
  {
    id: "react9",
    question: "Which naming convention is commonly used for React components?",
    options: ["PascalCase", "camelCase", "snake_case", "UPPERCASE"],
    answer: "PascalCase"
  },
  {
    id: "react10",
    question: "Which method is commonly used to render a React application?",
    options: ["createRoot()", "renderPage()", "startReact()", "display()"],
    answer: "createRoot()"
  },

  {
    id: "react11",
    question: "What are props in React?",
    options: [
      "Data passed from parent to child",
      "CSS styles",
      "Database values",
      "Routes"
    ],
    answer: "Data passed from parent to child"
  },
  {
    id: "react12",
    question: "Are props normally modified directly by the child component?",
    options: ["No", "Yes", "Only strings", "Only numbers"],
    answer: "No"
  },
  {
    id: "react13",
    question: "Which hook is used to manage state in a function component?",
    options: ["useState", "useData", "useValue", "useComponent"],
    answer: "useState"
  },
  {
    id: "react14",
    question: "Which hook is used for side effects?",
    options: ["useEffect", "useSideEffect", "useAction", "useEvent"],
    answer: "useEffect"
  },
  {
    id: "react15",
    question: "What does useState return?",
    options: [
      "Current state and a state-updating function",
      "Only current state",
      "Only a function",
      "A component"
    ],
    answer: "Current state and a state-updating function"
  },
  {
    id: "react16",
    question: "What happens when a state setter is called?",
    options: [
      "React schedules a re-render",
      "The browser closes",
      "The component is deleted",
      "Nothing happens"
    ],
    answer: "React schedules a re-render"
  },
  {
    id: "react17",
    question: "Which hook is used to access a DOM element or store a mutable reference?",
    options: ["useRef", "useDOM", "useElement", "useReference"],
    answer: "useRef"
  },
  {
    id: "react18",
    question: "Which hook can be used to memoize a calculated value?",
    options: ["useMemo", "useValue", "useCache", "useCalculate"],
    answer: "useMemo"
  },
  {
    id: "react19",
    question: "Which hook can memoize a function?",
    options: ["useCallback", "useFunction", "useMemoFunction", "useHandler"],
    answer: "useCallback"
  },
  {
    id: "react20",
    question: "Which hook can access context values?",
    options: ["useContext", "useProvider", "useData", "useGlobal"],
    answer: "useContext"
  },

  {
    id: "react21",
    question: "What is the purpose of the key prop when rendering lists?",
    options: [
      "Help React identify list items",
      "Change item color",
      "Create CSS classes",
      "Sort the list"
    ],
    answer: "Help React identify list items"
  },
  {
    id: "react22",
    question: "Which JavaScript method is commonly used to render a list in JSX?",
    options: ["map()", "loop()", "forEachOnly()", "iterate()"],
    answer: "map()"
  },
  {
    id: "react23",
    question: "How are CSS classes assigned in JSX?",
    options: ["className", "class", "cssClass", "styleClass"],
    answer: "className"
  },
  {
    id: "react24",
    question: "How are inline styles commonly written in JSX?",
    options: [
      "Using a JavaScript object",
      "Using a CSS file only",
      "Using className",
      "Using styleText"
    ],
    answer: "Using a JavaScript object"
  },
  {
    id: "react25",
    question: "Which attribute is used for a label's HTML association in JSX?",
    options: ["htmlFor", "for", "labelFor", "forLabel"],
    answer: "htmlFor"
  },
  {
    id: "react26",
    question: "Which event handler is used for a button click?",
    options: ["onClick", "onPress", "clickEvent", "onButton"],
    answer: "onClick"
  },
  {
    id: "react27",
    question: "Which event handler is commonly used for input changes?",
    options: ["onChange", "onInputChange", "changeInput", "onUpdate"],
    answer: "onChange"
  },
  {
    id: "react28",
    question: "Which event handler is commonly used when a form is submitted?",
    options: ["onSubmit", "onForm", "submitForm", "onSend"],
    answer: "onSubmit"
  },
  {
    id: "react29",
    question: "What is a controlled component?",
    options: [
      "A form element whose value is controlled by React state",
      "A component controlled by CSS",
      "A component with no state",
      "A component controlled by the browser only"
    ],
    answer: "A form element whose value is controlled by React state"
  },
  {
    id: "react30",
    question: "Which property prevents the default form submission behavior?",
    options: [
      "event.preventDefault()",
      "event.stopForm()",
      "event.preventSubmit()",
      "event.cancel()"
    ],
    answer: "event.preventDefault()"
  },

  {
    id: "react31",
    question: "What is conditional rendering?",
    options: [
      "Displaying UI based on a condition",
      "Rendering CSS only",
      "Rendering database records",
      "Creating routes"
    ],
    answer: "Displaying UI based on a condition"
  },
  {
    id: "react32",
    question: "Which operator is commonly used for conditional JSX rendering?",
    options: ["&&", "=>", "::", "??="],
    answer: "&&"
  },
  {
    id: "react33",
    question: "Which operator can be used for a two-way conditional expression?",
    options: ["Ternary operator", "Spread operator", "Rest operator", "Assignment operator"],
    answer: "Ternary operator"
  },
  {
    id: "react34",
    question: "What does the ternary operator contain?",
    options: [
      "condition ? value1 : value2",
      "condition && value",
      "if : else",
      "switch ? case"
    ],
    answer: "condition ? value1 : value2"
  },
  {
    id: "react35",
    question: "What is React Router mainly used for?",
    options: [
      "Client-side navigation",
      "Database management",
      "Styling components",
      "Compiling JavaScript"
    ],
    answer: "Client-side navigation"
  },
  {
    id: "react36",
    question: "Which component defines a route in React Router?",
    options: ["Route", "RouterPath", "Path", "Navigation"],
    answer: "Route"
  },
  {
    id: "react37",
    question: "Which component is commonly used to contain multiple routes?",
    options: ["Routes", "RouteList", "RouterRoutes", "Paths"],
    answer: "Routes"
  },
  {
    id: "react38",
    question: "Which component creates a clickable navigation link?",
    options: ["Link", "Nav", "NavigateLink", "RouteLinkOnly"],
    answer: "Link"
  },
  {
    id: "react39",
    question: "Which hook provides navigation functionality?",
    options: ["useNavigate", "useRoute", "useRedirect", "useNavigationOnly"],
    answer: "useNavigate"
  },
  {
    id: "react40",
    question: "Which hook provides information about the current URL?",
    options: ["useLocation", "useURL", "usePath", "useAddress"],
    answer: "useLocation"
  },

  {
    id: "react41",
    question: "What is lifting state up?",
    options: [
      "Moving shared state to a common parent",
      "Moving state to CSS",
      "Deleting component state",
      "Moving state to the server"
    ],
    answer: "Moving shared state to a common parent"
  },
  {
    id: "react42",
    question: "What is prop drilling?",
    options: [
      "Passing props through multiple component levels",
      "Changing props directly",
      "Deleting props",
      "Using CSS props"
    ],
    answer: "Passing props through multiple component levels"
  },
  {
    id: "react43",
    question: "Which API can help avoid prop drilling for shared values?",
    options: ["Context API", "Fetch API", "DOM API", "Storage API"],
    answer: "Context API"
  },
  {
    id: "react44",
    question: "Which component provides a context value to descendants?",
    options: ["Context.Provider", "Context.Consumer", "Context.Value", "Context.Data"],
    answer: "Context.Provider"
  },
  {
    id: "react45",
    question: "What is a fragment in React?",
    options: [
      "A way to group elements without adding an extra DOM element",
      "A database fragment",
      "A CSS container",
      "A routing component"
    ],
    answer: "A way to group elements without adding an extra DOM element"
  },
  {
    id: "react46",
    question: "Which shorthand represents a React Fragment?",
    options: ["<> </>", "<Fragment />", "<> </Fragment>", "[ ]"],
    answer: "<> </>"
  },
  {
    id: "react47",
    question: "Can a React component return multiple elements?",
    options: [
      "Yes, when wrapped in a parent or Fragment",
      "No, never",
      "Only using arrays",
      "Only using CSS"
    ],
    answer: "Yes, when wrapped in a parent or Fragment"
  },
  {
    id: "react48",
    question: "What is the Virtual DOM?",
    options: [
      "A lightweight representation of the UI used by React",
      "A real browser DOM replacement",
      "A database",
      "A CSS engine"
    ],
    answer: "A lightweight representation of the UI used by React"
  },
  {
    id: "react49",
    question: "What is reconciliation in React?",
    options: [
      "The process of determining necessary UI updates",
      "Installing React",
      "Creating CSS",
      "Connecting to MongoDB"
    ],
    answer: "The process of determining necessary UI updates"
  },
  {
    id: "react50",
    question: "What is a reusable component?",
    options: [
      "A component that can be used in multiple places",
      "A component that can only be used once",
      "A CSS class",
      "A database object"
    ],
    answer: "A component that can be used in multiple places"
  },

  {
    id: "react51",
    question: "Which package is commonly used for React DOM rendering?",
    options: ["react-dom", "react-render", "react-browser", "react-ui"],
    answer: "react-dom"
  },
  {
    id: "react52",
    question: "Which package contains React itself?",
    options: ["react", "react-core", "react-main", "react-library"],
    answer: "react"
  },
  {
    id: "react53",
    question: "Which file usually contains npm project dependencies?",
    options: ["package.json", "dependencies.json", "project.json", "npm.config"],
    answer: "package.json"
  },
  {
    id: "react54",
    question: "Which command installs project dependencies?",
    options: ["npm install", "npm start-install", "npm get", "npm dependencies"],
    answer: "npm install"
  },
  {
    id: "react55",
    question: "Which command commonly starts a Vite development server?",
    options: ["npm run dev", "npm start-vite", "vite start-app", "npm run server"],
    answer: "npm run dev"
  },
  {
    id: "react56",
    question: "What is a custom hook?",
    options: [
      "A reusable function that uses React hooks",
      "A CSS hook",
      "A database function",
      "A router component"
    ],
    answer: "A reusable function that uses React hooks"
  },
  {
    id: "react57",
    question: "What naming convention should custom hooks generally follow?",
    options: ["Start with 'use'", "Start with 'hook'", "End with 'Hook'", "Start with 'custom'"],
    answer: "Start with 'use'"
  },
  {
    id: "react58",
    question: "What should you generally avoid doing directly to React state?",
    options: [
      "Mutating it directly",
      "Updating it with its setter",
      "Reading it",
      "Using it in JSX"
    ],
    answer: "Mutating it directly"
  },
  {
    id: "react59",
    question: "What does React.StrictMode help with?",
    options: [
      "Highlighting potential problems during development",
      "Adding CSS",
      "Creating routes",
      "Connecting databases"
    ],
    answer: "Highlighting potential problems during development"
  },
  {
    id: "react60",
    question: "Which hook is useful for storing a value that persists between renders without causing a re-render when changed?",
    options: ["useRef", "useState", "useEffect", "useMemo"],
    answer: "useRef"
  }
];

export default reactQuestions;