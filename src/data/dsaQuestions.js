const dsaQuestions = [
  {
    id: "dsa1",
    question: "What does DSA stand for?",
    options: [
      "Data Structures and Algorithms",
      "Data System and Applications",
      "Database Structures and Algorithms",
      "Data Software Architecture"
    ],
    answer: "Data Structures and Algorithms"
  },
  {
    id: "dsa2",
    question: "Which data structure follows LIFO?",
    options: ["Stack", "Queue", "Array", "Linked List"],
    answer: "Stack"
  },
  {
    id: "dsa3",
    question: "Which data structure follows FIFO?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    answer: "Queue"
  },
  {
    id: "dsa4",
    question: "Which data structure stores elements in contiguous memory?",
    options: ["Array", "Linked List", "Tree", "Graph"],
    answer: "Array"
  },
  {
    id: "dsa5",
    question: "Which data structure uses nodes connected by pointers?",
    options: ["Linked List", "Array", "Stack", "Hash Table"],
    answer: "Linked List"
  },
  {
    id: "dsa6",
    question: "What is the first node of a linked list called?",
    options: ["Head", "Root", "Top", "Start Node"],
    answer: "Head"
  },
  {
    id: "dsa7",
    question: "What does the last node of a singly linked list usually point to?",
    options: ["NULL", "HEAD", "ROOT", "FIRST"],
    answer: "NULL"
  },
  {
    id: "dsa8",
    question: "Which data structure is commonly used for function call management?",
    options: ["Stack", "Queue", "Graph", "Heap"],
    answer: "Stack"
  },
  {
    id: "dsa9",
    question: "Which data structure is commonly used in BFS?",
    options: ["Queue", "Stack", "Heap", "Array"],
    answer: "Queue"
  },
  {
    id: "dsa10",
    question: "Which data structure is commonly used in DFS?",
    options: ["Stack", "Queue", "Heap", "Hash Table"],
    answer: "Stack"
  },

  {
    id: "dsa11",
    question: "What is the time complexity of accessing an array element by index?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },
  {
    id: "dsa12",
    question: "What is the average time complexity of searching in a hash table?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },
  {
    id: "dsa13",
    question: "What is the time complexity of linear search in the worst case?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
    answer: "O(n)"
  },
  {
    id: "dsa14",
    question: "Binary search requires the data to be:",
    options: [
      "Sorted",
      "Unsorted",
      "Random",
      "Stored in a linked list only"
    ],
    answer: "Sorted"
  },
  {
    id: "dsa15",
    question: "What is the worst-case time complexity of binary search?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n²)"],
    answer: "O(log n)"
  },
  {
    id: "dsa16",
    question: "Which searching algorithm checks elements one by one?",
    options: ["Linear Search", "Binary Search", "Hash Search", "Jump Sort"],
    answer: "Linear Search"
  },
  {
    id: "dsa17",
    question: "Which sorting algorithm repeatedly selects the smallest element?",
    options: [
      "Selection Sort",
      "Bubble Sort",
      "Merge Sort",
      "Quick Sort"
    ],
    answer: "Selection Sort"
  },
  {
    id: "dsa18",
    question: "Which sorting algorithm repeatedly swaps adjacent elements?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Merge Sort",
      "Heap Sort"
    ],
    answer: "Bubble Sort"
  },
  {
    id: "dsa19",
    question: "What is the average time complexity of Merge Sort?",
    options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
    answer: "O(n log n)"
  },
  {
    id: "dsa20",
    question: "What is the average time complexity of Quick Sort?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    answer: "O(n log n)"
  },

  {
    id: "dsa21",
    question: "What is the worst-case time complexity of Quick Sort?",
    options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
    answer: "O(n²)"
  },
  {
    id: "dsa22",
    question: "Which sorting algorithm uses divide and conquer?",
    options: ["Merge Sort", "Bubble Sort", "Selection Sort", "Counting only"],
    answer: "Merge Sort"
  },
  {
    id: "dsa23",
    question: "Which sorting algorithm is generally considered stable?",
    options: ["Merge Sort", "Quick Sort", "Heap Sort", "Selection Sort"],
    answer: "Merge Sort"
  },
  {
    id: "dsa24",
    question: "What is the worst-case time complexity of Bubble Sort?",
    options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"],
    answer: "O(n²)"
  },
  {
    id: "dsa25",
    question: "Which sorting algorithm uses a heap data structure?",
    options: ["Heap Sort", "Merge Sort", "Bubble Sort", "Insertion Sort"],
    answer: "Heap Sort"
  },
  {
    id: "dsa26",
    question: "Which sorting algorithm builds the final sorted array one item at a time?",
    options: ["Insertion Sort", "Merge Sort", "Heap Sort", "Quick Sort"],
    answer: "Insertion Sort"
  },
  {
    id: "dsa27",
    question: "What is the worst-case complexity of Insertion Sort?",
    options: ["O(n²)", "O(n log n)", "O(log n)", "O(1)"],
    answer: "O(n²)"
  },
  {
    id: "dsa28",
    question: "Which data structure is used to implement a priority queue efficiently?",
    options: ["Heap", "Stack", "Linked List", "Array only"],
    answer: "Heap"
  },
  {
    id: "dsa29",
    question: "In a max heap, where is the largest element located?",
    options: ["Root", "Last node", "Leaf", "Middle"],
    answer: "Root"
  },
  {
    id: "dsa30",
    question: "In a min heap, where is the smallest element located?",
    options: ["Root", "Last node", "Leaf", "Middle"],
    answer: "Root"
  },

  {
    id: "dsa31",
    question: "What is the maximum number of children a binary tree node can have?",
    options: ["2", "1", "3", "4"],
    answer: "2"
  },
  {
    id: "dsa32",
    question: "The top node of a tree is called:",
    options: ["Root", "Head", "Top", "Parent"],
    answer: "Root"
  },
  {
    id: "dsa33",
    question: "A node with no children is called:",
    options: ["Leaf", "Root", "Parent", "Internal"],
    answer: "Leaf"
  },
  {
    id: "dsa34",
    question: "In a Binary Search Tree, values in the left subtree are generally:",
    options: [
      "Less than the node",
      "Greater than the node",
      "Equal only",
      "Random"
    ],
    answer: "Less than the node"
  },
  {
    id: "dsa35",
    question: "In a Binary Search Tree, values in the right subtree are generally:",
    options: [
      "Greater than the node",
      "Less than the node",
      "Always equal",
      "Random"
    ],
    answer: "Greater than the node"
  },
  {
    id: "dsa36",
    question: "Which traversal visits Root, Left, Right?",
    options: ["Preorder", "Inorder", "Postorder", "Level Order"],
    answer: "Preorder"
  },
  {
    id: "dsa37",
    question: "Which traversal visits Left, Root, Right?",
    options: ["Inorder", "Preorder", "Postorder", "Level Order"],
    answer: "Inorder"
  },
  {
    id: "dsa38",
    question: "Which traversal visits Left, Right, Root?",
    options: ["Postorder", "Preorder", "Inorder", "Level Order"],
    answer: "Postorder"
  },
  {
    id: "dsa39",
    question: "Which traversal visits nodes level by level?",
    options: ["Level Order", "Preorder", "Inorder", "Postorder"],
    answer: "Level Order"
  },
  {
    id: "dsa40",
    question: "Which data structure is commonly used for level-order tree traversal?",
    options: ["Queue", "Stack", "Heap", "Hash Table"],
    answer: "Queue"
  },

  {
    id: "dsa41",
    question: "What is a graph?",
    options: [
      "A collection of vertices and edges",
      "A collection of arrays",
      "Only a tree",
      "A sorted list"
    ],
    answer: "A collection of vertices and edges"
  },
  {
    id: "dsa42",
    question: "What is another name for a graph node?",
    options: ["Vertex", "Root", "Leaf", "Pointer"],
    answer: "Vertex"
  },
  {
    id: "dsa43",
    question: "What connects two vertices in a graph?",
    options: ["Edge", "Node", "Root", "Pointer"],
    answer: "Edge"
  },
  {
    id: "dsa44",
    question: "Which graph traversal uses a queue?",
    options: ["BFS", "DFS", "Dijkstra", "Prim"],
    answer: "BFS"
  },
  {
    id: "dsa45",
    question: "What does BFS stand for?",
    options: [
      "Breadth First Search",
      "Binary First Search",
      "Breadth Fast Search",
      "Binary Fast Search"
    ],
    answer: "Breadth First Search"
  },
  {
    id: "dsa46",
    question: "What does DFS stand for?",
    options: [
      "Depth First Search",
      "Data First Search",
      "Depth Fast Search",
      "Data Fast Search"
    ],
    answer: "Depth First Search"
  },
  {
    id: "dsa47",
    question: "Which algorithm finds shortest paths from a source in a graph with non-negative edge weights?",
    options: ["Dijkstra's Algorithm", "Kruskal's Algorithm", "DFS", "Binary Search"],
    answer: "Dijkstra's Algorithm"
  },
  {
    id: "dsa48",
    question: "Which algorithm is used to find a Minimum Spanning Tree?",
    options: [
      "Kruskal's Algorithm",
      "Binary Search",
      "Linear Search",
      "Floyd's Search"
    ],
    answer: "Kruskal's Algorithm"
  },
  {
    id: "dsa49",
    question: "Which algorithm is also used to find a Minimum Spanning Tree?",
    options: ["Prim's Algorithm", "Binary Search", "BFS", "Merge Sort"],
    answer: "Prim's Algorithm"
  },
  {
    id: "dsa50",
    question: "What is a graph with direction on its edges called?",
    options: [
      "Directed Graph",
      "Undirected Graph",
      "Binary Graph",
      "Linear Graph"
    ],
    answer: "Directed Graph"
  },

  {
    id: "dsa51",
    question: "What is recursion?",
    options: [
      "A function calling itself",
      "A loop only",
      "A data structure",
      "A sorting method"
    ],
    answer: "A function calling itself"
  },
  {
    id: "dsa52",
    question: "What prevents infinite recursion?",
    options: [
      "Base Case",
      "Loop",
      "Pointer",
      "Array"
    ],
    answer: "Base Case"
  },
  {
    id: "dsa53",
    question: "Which data structure is useful for recursion?",
    options: ["Stack", "Queue", "Graph", "Hash Table"],
    answer: "Stack"
  },
  {
    id: "dsa54",
    question: "What is Big-O notation used to describe?",
    options: [
      "Algorithm complexity",
      "Variable type",
      "Database size",
      "Programming language"
    ],
    answer: "Algorithm complexity"
  },
  {
    id: "dsa55",
    question: "Which complexity is generally constant time?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },
  {
    id: "dsa56",
    question: "Which complexity represents logarithmic time?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n²)"],
    answer: "O(log n)"
  },
  {
    id: "dsa57",
    question: "Which complexity represents linear time?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: "O(n)"
  },
  {
    id: "dsa58",
    question: "Which data structure provides key-value storage?",
    options: ["Hash Table", "Stack", "Queue", "Tree only"],
    answer: "Hash Table"
  },
  {
    id: "dsa59",
    question: "What is a collision in hashing?",
    options: [
      "Two keys map to the same hash location",
      "A key is deleted",
      "A table becomes empty",
      "A value becomes zero"
    ],
    answer: "Two keys map to the same hash location"
  },
  {
    id: "dsa60",
    question: "Which technique can be used to resolve hash collisions?",
    options: [
      "Chaining",
      "Binary Search",
      "Merge Sort",
      "Recursion only"
    ],
    answer: "Chaining"
  }
];

export default dsaQuestions;