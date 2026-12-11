const cssQuestions = [
  {
    id: "css1",
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    id: "css2",
    question: "Which HTML tag is used to link an external CSS file?",
    options: ["<link>", "<style>", "<css>", "<script>"],
    answer: "<link>"
  },
  {
    id: "css3",
    question: "Which property changes the text color?",
    options: ["color", "text-color", "font-color", "foreground"],
    answer: "color"
  },
  {
    id: "css4",
    question: "Which property changes the background color?",
    options: ["background-color", "bg-color", "color-background", "background"],
    answer: "background-color"
  },
  {
    id: "css5",
    question: "Which property changes the font size?",
    options: ["font-size", "text-size", "font-height", "size"],
    answer: "font-size"
  },
  {
    id: "css6",
    question: "Which property changes the font type?",
    options: ["font-family", "font-type", "text-family", "font-style"],
    answer: "font-family"
  },
  {
    id: "css7",
    question: "Which property makes text bold?",
    options: ["font-weight", "text-bold", "font-bold", "weight"],
    answer: "font-weight"
  },
  {
    id: "css8",
    question: "Which property makes text italic?",
    options: ["font-style", "text-style", "font-italic", "italic"],
    answer: "font-style"
  },
  {
    id: "css9",
    question: "Which property aligns text horizontally?",
    options: ["text-align", "align-text", "text-position", "horizontal-align"],
    answer: "text-align"
  },
  {
    id: "css10",
    question: "Which value centers text?",
    options: ["center", "middle", "central", "align-center"],
    answer: "center"
  },

  {
    id: "css11",
    question: "Which property adds space inside an element?",
    options: ["padding", "margin", "spacing", "inside-space"],
    answer: "padding"
  },
  {
    id: "css12",
    question: "Which property adds space outside an element?",
    options: ["margin", "padding", "outside-space", "gap"],
    answer: "margin"
  },
  {
    id: "css13",
    question: "Which property sets the width of an element?",
    options: ["width", "element-width", "size-width", "length"],
    answer: "width"
  },
  {
    id: "css14",
    question: "Which property sets the height of an element?",
    options: ["height", "element-height", "size-height", "length"],
    answer: "height"
  },
  {
    id: "css15",
    question: "Which property creates a border around an element?",
    options: ["border", "outline-box", "box-border", "line"],
    answer: "border"
  },
  {
    id: "css16",
    question: "Which property rounds the corners of an element?",
    options: ["border-radius", "corner-radius", "radius", "round-border"],
    answer: "border-radius"
  },
  {
    id: "css17",
    question: "Which property adds a shadow around a box?",
    options: ["box-shadow", "element-shadow", "shadow-box", "border-shadow"],
    answer: "box-shadow"
  },
  {
    id: "css18",
    question: "Which property adds a shadow to text?",
    options: ["text-shadow", "font-shadow", "shadow-text", "letter-shadow"],
    answer: "text-shadow"
  },
  {
    id: "css19",
    question: "Which property controls transparency?",
    options: ["opacity", "transparent", "visibility", "alpha"],
    answer: "opacity"
  },
  {
    id: "css20",
    question: "Which property controls the space between lines of text?",
    options: ["line-height", "line-spacing", "text-height", "row-height"],
    answer: "line-height"
  },

  {
    id: "css21",
    question: "Which CSS display value enables Flexbox?",
    options: ["flex", "flexbox", "box-flex", "display-flex"],
    answer: "flex"
  },
  {
    id: "css22",
    question: "Which property sets the main-axis alignment in Flexbox?",
    options: ["justify-content", "align-items", "flex-align", "main-align"],
    answer: "justify-content"
  },
  {
    id: "css23",
    question: "Which property sets cross-axis alignment in Flexbox?",
    options: ["align-items", "justify-content", "cross-align", "align-content-only"],
    answer: "align-items"
  },
  {
    id: "css24",
    question: "Which property controls the direction of flex items?",
    options: ["flex-direction", "direction", "flex-flow-direction", "item-direction"],
    answer: "flex-direction"
  },
  {
    id: "css25",
    question: "Which value arranges flex items vertically?",
    options: ["column", "vertical", "row", "stack"],
    answer: "column"
  },
  {
    id: "css26",
    question: "Which value arranges flex items horizontally?",
    options: ["row", "horizontal", "line", "column"],
    answer: "row"
  },
  {
    id: "css27",
    question: "Which property creates space between flex or grid items?",
    options: ["gap", "spacing", "item-gap", "space"],
    answer: "gap"
  },
  {
    id: "css28",
    question: "Which CSS display value enables Grid layout?",
    options: ["grid", "gridbox", "display-grid", "table-grid"],
    answer: "grid"
  },
  {
    id: "css29",
    question: "Which property defines columns in CSS Grid?",
    options: ["grid-template-columns", "grid-columns", "column-template", "grid-column-layout"],
    answer: "grid-template-columns"
  },
  {
    id: "css30",
    question: "Which property defines rows in CSS Grid?",
    options: ["grid-template-rows", "grid-rows", "row-template", "grid-row-layout"],
    answer: "grid-template-rows"
  },

  {
    id: "css31",
    question: "Which position value keeps an element in normal document flow?",
    options: ["static", "relative", "absolute", "fixed"],
    answer: "static"
  },
  {
    id: "css32",
    question: "Which position value positions an element relative to its normal position?",
    options: ["relative", "absolute", "fixed", "static"],
    answer: "relative"
  },
  {
    id: "css33",
    question: "Which position value positions an element relative to its nearest positioned ancestor?",
    options: ["absolute", "relative", "fixed", "static"],
    answer: "absolute"
  },
  {
    id: "css34",
    question: "Which position value keeps an element fixed relative to the viewport?",
    options: ["fixed", "absolute", "sticky", "relative"],
    answer: "fixed"
  },
  {
    id: "css35",
    question: "Which position value can stick while scrolling?",
    options: ["sticky", "fixed", "absolute", "relative"],
    answer: "sticky"
  },
  {
    id: "css36",
    question: "Which property controls stacking order?",
    options: ["z-index", "stack-order", "layer", "position-index"],
    answer: "z-index"
  },
  {
    id: "css37",
    question: "Which property controls what happens when content overflows?",
    options: ["overflow", "content-flow", "over-content", "flow"],
    answer: "overflow"
  },
  {
    id: "css38",
    question: "Which value hides overflowing content?",
    options: ["hidden", "none", "invisible", "clip-content"],
    answer: "hidden"
  },
  {
    id: "css39",
    question: "Which property controls an element's visibility?",
    options: ["visibility", "visible-control", "display-visible", "show"],
    answer: "visibility"
  },
  {
    id: "css40",
    question: "Which display value completely removes an element from layout?",
    options: ["none", "hidden", "invisible", "remove"],
    answer: "none"
  },

  {
    id: "css41",
    question: "Which selector targets an element by its ID?",
    options: ["#id", ".id", "id", "*id"],
    answer: "#id"
  },
  {
    id: "css42",
    question: "Which selector targets elements by class?",
    options: [".class", "#class", "class", "*class"],
    answer: ".class"
  },
  {
    id: "css43",
    question: "Which selector targets all elements?",
    options: ["*", "all", "#", "."],
    answer: "*"
  },
  {
    id: "css44",
    question: "Which selector targets all paragraph elements?",
    options: ["p", ".p", "#p", "*p"],
    answer: "p"
  },
  {
    id: "css45",
    question: "Which pseudo-class applies styles when the mouse is over an element?",
    options: [":hover", ":mouse", ":over", ":active-hover"],
    answer: ":hover"
  },
  {
    id: "css46",
    question: "Which pseudo-class applies when an input receives focus?",
    options: [":focus", ":active", ":input", ":selected"],
    answer: ":focus"
  },
  {
    id: "css47",
    question: "Which pseudo-element inserts content before an element?",
    options: ["::before", "::start", ":before-content", "::first"],
    answer: "::before"
  },
  {
    id: "css48",
    question: "Which pseudo-element inserts content after an element?",
    options: ["::after", "::end", ":after-content", "::last"],
    answer: "::after"
  },
  {
    id: "css49",
    question: "Which property controls the cursor appearance?",
    options: ["cursor", "mouse-pointer", "pointer", "cursor-style"],
    answer: "cursor"
  },
  {
    id: "css50",
    question: "Which cursor value displays a hand pointer?",
    options: ["pointer", "hand", "click", "select"],
    answer: "pointer"
  },

  {
    id: "css51",
    question: "Which unit is relative to the root element's font size?",
    options: ["rem", "em", "%", "vh"],
    answer: "rem"
  },
  {
    id: "css52",
    question: "Which unit is relative to the parent element's font size?",
    options: ["em", "rem", "vh", "px"],
    answer: "em"
  },
  {
    id: "css53",
    question: "Which unit represents a percentage of the viewport width?",
    options: ["vw", "vh", "%w", "vwidth"],
    answer: "vw"
  },
  {
    id: "css54",
    question: "Which unit represents a percentage of the viewport height?",
    options: ["vh", "vw", "%h", "vheight"],
    answer: "vh"
  },
  {
    id: "css55",
    question: "Which at-rule is used for responsive design?",
    options: ["@media", "@responsive", "@screen", "@device"],
    answer: "@media"
  },
  {
    id: "css56",
    question: "Which property controls the order of flex items?",
    options: ["order", "flex-order", "item-order", "position-order"],
    answer: "order"
  },
  {
    id: "css57",
    question: "Which property allows flex items to move onto multiple lines?",
    options: ["flex-wrap", "wrap", "flex-line", "line-wrap"],
    answer: "flex-wrap"
  },
  {
    id: "css58",
    question: "Which property changes the appearance of list markers?",
    options: ["list-style-type", "list-marker", "marker-style", "list-type"],
    answer: "list-style-type"
  },
  {
    id: "css59",
    question: "Which property controls the style of an element's outline?",
    options: ["outline-style", "border-style", "outline-type", "line-style"],
    answer: "outline-style"
  },
  {
    id: "css60",
    question: "Which CSS function is commonly used for calculations?",
    options: ["calc()", "calculate()", "math()", "compute()"],
    answer: "calc()"
  }
];

export default cssQuestions;