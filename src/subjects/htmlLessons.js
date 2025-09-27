export const htmlLessons = [
  {
    id: 1,
    title: "Introduction to HTML",
    description: `
HTML (HyperText Markup Language) is the backbone of all web pages.
Advantages & Usage:
1. Defines structure of a webpage.
2. Platform independent and works in all browsers.
3. Easy to learn and widely used.
4. Forms the foundation for CSS and JavaScript.
5. Supports multimedia (images, audio, video).
6. SEO-friendly when used properly.
7. Lightweight and fast.
8. Compatible with all modern frameworks.
9. Flexible for both static and dynamic sites.
10. Standardized by W3C.`,
    code: "<h1>Hello, World!</h1>",
  },
  {
    id: 2,
    title: "Headings & Paragraphs",
    description: `
Headings (<h1>-<h6>) define importance, <p> defines text blocks.
Usage:
1. <h1> is the most important heading.
2. Use headings for SEO.
3. <p> groups text into paragraphs.
4. Improves readability.
5. Essential for content structure.`,
    code: "<h1>Main Heading</h1>\n<p>This is a paragraph of text.</p>",
  },
  {
    id: 3,
    title: "Formatting Text",
    description: `
HTML supports text formatting tags like <b>, <i>, <u>.
Advantages:
1. Highlight important words.
2. Make content visually appealing.
3. Accessible for screen readers.`,
    code: "<b>Bold</b>, <i>Italic</i>, <u>Underline</u>",
  },
  {
    id: 4,
    title: "Links",
    description: `
Links (<a>) connect web pages.
Advantages:
1. Enable navigation.
2. Improve SEO.
3. Allow internal & external linking.
4. Support attributes like target="_blank".`,
    code: '<a href="https://google.com" target="_blank">Visit Google</a>',
  },
  {
    id: 5,
    title: "Images",
    description: `
Images (<img>) enhance web content.
Advantages:
1. Visual appeal.
2. Support alt text for accessibility.
3. Can be styled with CSS.
4. Support multiple formats (PNG, JPG, SVG).`,
    code: '<img src="https://via.placeholder.com/150" alt="Placeholder"/>',
  },
  {
    id: 6,
    title: "Lists",
    description: `
Lists are of two types: ordered (<ol>) and unordered (<ul>).
Usage:
1. <ul> creates bullet lists.
2. <ol> creates numbered lists.
3. <li> defines list items.
4. Useful for menus and steps.`,
    code: "<ul><li>Apple</li><li>Banana</li></ul>",
  },
  {
    id: 7,
    title: "Tables",
    description: `
Tables (<table>) organize data.
Advantages:
1. Present tabular information.
2. Combine with <tr>, <td>, <th>.
3. Support attributes like border, colspan.
4. Can be styled with CSS.`,
    code: `<table border="1">
  <tr><th>Name</th><th>Age</th></tr>
  <tr><td>Alice</td><td>22</td></tr>
</table>`,
  },
  {
    id: 8,
    title: "Forms",
    description: `
Forms (<form>) collect user input.
Advantages:
1. Interactive input collection.
2. Supports text, radio, checkbox, select.
3. Works with backend processing.
4. Key for authentication, surveys.`,
    code: `<form>
  <input type="text" placeholder="Enter name"/>
  <button type="submit">Submit</button>
</form>`,
  },
  {
    id: 9,
    title: "Input Types",
    description: `
HTML5 added many input types.
Examples:
1. text, password, email.
2. number, range, date.
3. checkbox, radio.
4. Makes forms user-friendly.`,
    code: `<input type="email" placeholder="Enter email"/>\n<input type="date"/>`,
  },
  {
    id: 10,
    title: "Semantic Elements",
    description: `
Semantic tags give meaning to content.
Examples:
<header>, <footer>, <article>, <section>, <nav>.
Advantages:
1. SEO-friendly.
2. Improves accessibility.
3. Easier for developers.`,
    code: `<header><h1>Site Title</h1></header>\n<section>Content here</section>`,
  },
  {
    id: 11,
    title: "Multimedia: Audio",
    description: `
<audio> embeds sound files.
Advantages:
1. Supports controls.
2. Compatible formats: mp3, wav, ogg.`,
    code: `<audio controls>
  <source src="sample.mp3" type="audio/mpeg"/>
</audio>`,
  },
  {
    id: 12,
    title: "Multimedia: Video",
    description: `
<video> embeds videos.
Advantages:
1. Supports autoplay, loop, controls.
2. Widely used for tutorials, ads.`,
    code: `<video width="300" controls>
  <source src="sample.mp4" type="video/mp4"/>
</video>`,
  },
  {
    id: 13,
    title: "Iframes",
    description: `
<iframe> embeds external sites or maps.
Usage:
1. Embed YouTube videos.
2. Display Google Maps.`,
    code: `<iframe src="https://example.com" width="300" height="200"></iframe>`,
  },
  {
    id: 14,
    title: "Forms: Select & Options",
    description: `
<select> creates dropdowns.
Advantages:
1. Easy selection.
2. Improves UX.`,
    code: `<select>
  <option>Apple</option>
  <option>Banana</option>
</select>`,
  },
  {
    id: 15,
    title: "Forms: Textarea",
    description: `
<textarea> allows multi-line input.
Advantages:
1. Good for feedback forms.
2. Adjustable size.`,
    code: `<textarea rows="4" cols="30">Type here...</textarea>`,
  },
  {
    id: 16,
    title: "Forms: Buttons",
    description: `
<button> triggers actions.
Advantages:
1. Submits forms.
2. Supports onclick events.`,
    code: `<button onclick="alert('Clicked!')">Click Me</button>`,
  },
  {
    id: 17,
    title: "Attributes",
    description: `
Global attributes include:
1. id, class for styling.
2. title for tooltips.
3. style for inline CSS.`,
    code: `<p id="para1" class="text">Hello</p>`,
  },
  {
    id: 18,
    title: "Forms: Validation",
    description: `
HTML5 supports validation.
Examples:
1. required attribute.
2. pattern for regex.
3. minlength, maxlength.`,
    code: `<input type="text" required pattern="[A-Za-z]+"/>`,
  },
  {
    id: 19,
    title: "Meta Tags",
    description: `
<meta> gives page metadata.
Usage:
1. SEO keywords.
2. Responsive viewport.`,
    code: `<meta name="description" content="Learn HTML"/>`,
  },
  {
    id: 20,
    title: "Best Practices",
    description: `
Summary of good practices:
1. Use semantic tags.
2. Optimize images.
3. Validate HTML.
4. Use alt attributes.
5. Keep structure clean.`,
    code: "<!-- Well-structured HTML page -->",
  },
];

export default htmlLessons;
