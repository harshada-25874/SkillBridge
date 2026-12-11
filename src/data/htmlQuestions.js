const htmlQuestions = [
  {
    id: "html1",
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperText Machine Language",
      "Hyperlink Markup Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    id: "html2",
    question: "Which tag is used for the largest heading?",
    options: ["<h1>", "<h6>", "<heading>", "<head>"],
    answer: "<h1>"
  },
  {
    id: "html3",
    question: "Which tag is used to create a paragraph?",
    options: ["<p>", "<para>", "<paragraph>", "<text>"],
    answer: "<p>"
  },
  {
    id: "html4",
    question: "Which tag creates a line break?",
    options: ["<br>", "<break>", "<lb>", "<newline>"],
    answer: "<br>"
  },
  {
    id: "html5",
    question: "Which tag creates a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    id: "html6",
    question: "Which attribute specifies the destination of a hyperlink?",
    options: ["href", "src", "link", "url"],
    answer: "href"
  },
  {
    id: "html7",
    question: "Which tag is used to display an image?",
    options: ["<img>", "<image>", "<picture>", "<src>"],
    answer: "<img>"
  },
  {
    id: "html8",
    question: "Which attribute specifies the image path?",
    options: ["src", "href", "path", "link"],
    answer: "src"
  },
  {
    id: "html9",
    question: "Which attribute provides alternative text for an image?",
    options: ["alt", "title", "text", "description"],
    answer: "alt"
  },
  {
    id: "html10",
    question: "Which tag creates an unordered list?",
    options: ["<ul>", "<ol>", "<list>", "<li>"],
    answer: "<ul>"
  },

  {
    id: "html11",
    question: "Which tag creates an ordered list?",
    options: ["<ol>", "<ul>", "<list>", "<order>"],
    answer: "<ol>"
  },
  {
    id: "html12",
    question: "Which tag represents a list item?",
    options: ["<li>", "<item>", "<list-item>", "<i>"],
    answer: "<li>"
  },
  {
    id: "html13",
    question: "Which tag is used to create a table?",
    options: ["<table>", "<tab>", "<tbl>", "<grid>"],
    answer: "<table>"
  },
  {
    id: "html14",
    question: "Which tag represents a table row?",
    options: ["<tr>", "<row>", "<td>", "<th>"],
    answer: "<tr>"
  },
  {
    id: "html15",
    question: "Which tag represents a table data cell?",
    options: ["<td>", "<tr>", "<th>", "<cell>"],
    answer: "<td>"
  },
  {
    id: "html16",
    question: "Which tag represents a table header cell?",
    options: ["<th>", "<header>", "<thead-cell>", "<td>"],
    answer: "<th>"
  },
  {
    id: "html17",
    question: "Which tag defines the header section of a table?",
    options: ["<thead>", "<header>", "<th>", "<table-head>"],
    answer: "<thead>"
  },
  {
    id: "html18",
    question: "Which tag defines the body section of a table?",
    options: ["<tbody>", "<body>", "<table-body>", "<tdata>"],
    answer: "<tbody>"
  },
  {
    id: "html19",
    question: "Which tag defines a form?",
    options: ["<form>", "<input>", "<fieldset>", "<data>"],
    answer: "<form>"
  },
  {
    id: "html20",
    question: "Which tag creates a text input field?",
    options: ["<input>", "<text>", "<textbox>", "<field>"],
    answer: "<input>"
  },

  {
    id: "html21",
    question: "Which input type is used for passwords?",
    options: ["password", "secret", "hidden-password", "pass"],
    answer: "password"
  },
  {
    id: "html22",
    question: "Which input type is used for email addresses?",
    options: ["email", "mail", "text-email", "address"],
    answer: "email"
  },
  {
    id: "html23",
    question: "Which input type creates a checkbox?",
    options: ["checkbox", "check", "tick", "select"],
    answer: "checkbox"
  },
  {
    id: "html24",
    question: "Which input type creates a radio button?",
    options: ["radio", "option", "choice", "select"],
    answer: "radio"
  },
  {
    id: "html25",
    question: "Which tag creates a dropdown list?",
    options: ["<select>", "<dropdown>", "<option-list>", "<list>"],
    answer: "<select>"
  },
  {
    id: "html26",
    question: "Which tag defines an option inside a select element?",
    options: ["<option>", "<choice>", "<item>", "<select-option>"],
    answer: "<option>"
  },
  {
    id: "html27",
    question: "Which tag creates a multi-line text input?",
    options: ["<textarea>", "<textbox>", "<inputarea>", "<text>"],
    answer: "<textarea>"
  },
  {
    id: "html28",
    question: "Which attribute makes an input field mandatory?",
    options: ["required", "mandatory", "must", "validate"],
    answer: "required"
  },
  {
    id: "html29",
    question: "Which attribute gives a hint inside an input field?",
    options: ["placeholder", "hint", "help", "message"],
    answer: "placeholder"
  },
  {
    id: "html30",
    question: "Which attribute connects a label to an input?",
    options: ["for", "connect", "target", "input-id"],
    answer: "for"
  },

  {
    id: "html31",
    question: "Which tag defines the document title?",
    options: ["<title>", "<head-title>", "<name>", "<heading>"],
    answer: "<title>"
  },
  {
    id: "html32",
    question: "Where is the <title> element placed?",
    options: ["<head>", "<body>", "<footer>", "<main>"],
    answer: "<head>"
  },
  {
    id: "html33",
    question: "Which tag contains visible page content?",
    options: ["<body>", "<main>", "<content>", "<page>"],
    answer: "<body>"
  },
  {
    id: "html34",
    question: "Which tag contains metadata and document information?",
    options: ["<head>", "<meta>", "<info>", "<header>"],
    answer: "<head>"
  },
  {
    id: "html35",
    question: "Which declaration specifies HTML5?",
    options: ["<!DOCTYPE html>", "<DOCTYPE5>", "<HTML5>", "<DOCTYPE HTML5>"],
    answer: "<!DOCTYPE html>"
  },
  {
    id: "html36",
    question: "Which tag is used to include CSS in an HTML document?",
    options: ["<style>", "<css>", "<stylesheet>", "<design>"],
    answer: "<style>"
  },
  {
    id: "html37",
    question: "Which tag links an external CSS file?",
    options: ["<link>", "<css>", "<style>", "<stylesheet>"],
    answer: "<link>"
  },
  {
    id: "html38",
    question: "Which tag is used to include JavaScript?",
    options: ["<script>", "<javascript>", "<js>", "<code>"],
    answer: "<script>"
  },
  {
    id: "html39",
    question: "Which attribute is used to assign a unique identifier?",
    options: ["id", "class", "name", "identifier"],
    answer: "id"
  },
  {
    id: "html40",
    question: "Which attribute can be shared by multiple elements for styling?",
    options: ["class", "id", "style-id", "group"],
    answer: "class"
  },

  {
    id: "html41",
    question: "Which semantic tag represents the main content of a page?",
    options: ["<main>", "<content>", "<section>", "<body>"],
    answer: "<main>"
  },
  {
    id: "html42",
    question: "Which semantic tag represents navigation links?",
    options: ["<nav>", "<navigation>", "<menu>", "<links>"],
    answer: "<nav>"
  },
  {
    id: "html43",
    question: "Which semantic tag represents an independent article?",
    options: ["<article>", "<post>", "<content>", "<section>"],
    answer: "<article>"
  },
  {
    id: "html44",
    question: "Which semantic tag represents a section of content?",
    options: ["<section>", "<part>", "<division>", "<content>"],
    answer: "<section>"
  },
  {
    id: "html45",
    question: "Which semantic tag represents the bottom section of a page?",
    options: ["<footer>", "<bottom>", "<end>", "<foot>"],
    answer: "<footer>"
  },
  {
    id: "html46",
    question: "Which semantic tag represents introductory content?",
    options: ["<header>", "<intro>", "<top>", "<heading>"],
    answer: "<header>"
  },
  {
    id: "html47",
    question: "Which tag is used for emphasized text?",
    options: ["<em>", "<italic>", "<i>", "<strong>"],
    answer: "<em>"
  },
  {
    id: "html48",
    question: "Which tag represents strong importance?",
    options: ["<strong>", "<bold>", "<b>", "<important>"],
    answer: "<strong>"
  },
  {
    id: "html49",
    question: "Which tag displays a horizontal line?",
    options: ["<hr>", "<line>", "<horizontal>", "<br>"],
    answer: "<hr>"
  },
  {
    id: "html50",
    question: "Which tag is used for a quotation?",
    options: ["<blockquote>", "<quote>", "<qtext>", "<quotation>"],
    answer: "<blockquote>"
  },

  {
    id: "html51",
    question: "Which tag embeds a video?",
    options: ["<video>", "<media>", "<movie>", "<film>"],
    answer: "<video>"
  },
  {
    id: "html52",
    question: "Which tag embeds audio?",
    options: ["<audio>", "<sound>", "<music>", "<media>"],
    answer: "<audio>"
  },
  {
    id: "html53",
    question: "Which tag is used to embed another webpage?",
    options: ["<iframe>", "<frame>", "<embed-page>", "<web>"],
    answer: "<iframe>"
  },
  {
    id: "html54",
    question: "Which attribute opens a link in a new browser tab?",
    options: ["target=\"_blank\"", "new=\"tab\"", "open=\"new\"", "target=\"new\""],
    answer: "target=\"_blank\""
  },
  {
    id: "html55",
    question: "Which HTML entity represents a non-breaking space?",
    options: ["&nbsp;", "&space;", "&blank;", "&nspace;"],
    answer: "&nbsp;"
  },
  {
    id: "html56",
    question: "Which tag is used to define a description list?",
    options: ["<dl>", "<description>", "<list-description>", "<desc>"],
    answer: "<dl>"
  },
  {
    id: "html57",
    question: "Which tag defines a term in a description list?",
    options: ["<dt>", "<term>", "<dd>", "<define>"],
    answer: "<dt>"
  },
  {
    id: "html58",
    question: "Which tag defines the description in a description list?",
    options: ["<dd>", "<description>", "<dt>", "<details>"],
    answer: "<dd>"
  },
  {
    id: "html59",
    question: "Which tag is used to group inline elements?",
    options: ["<span>", "<inline>", "<group>", "<label>"],
    answer: "<span>"
  },
  {
    id: "html60",
    question: "Which tag is commonly used as a block-level container?",
    options: ["<div>", "<container>", "<block>", "<section>"],
    answer: "<div>"
  }
];

export default htmlQuestions;