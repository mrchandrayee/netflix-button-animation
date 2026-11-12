# Netflix Button Animation — HTML & CSS

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/netflix-button-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 7.37-second screen recording.

## Video observations

The tutorial title reads **Netflix Button Animation Using HTML CSS**.

The demo button has:
- Dark charcoal background in its resting state.
- Red `NETFLIX` lettering with letter spacing.
- On hover, a bright red background and white text.
- A soft red outer glow.
- Vertical red scan/glitch stripes that flash across the button.
- A short highlight sweep.
- A dark purple tutorial canvas, HTML/CSS code panels and creator footer.

## Readable source structure recreated from the video

### HTML
```html
<button class="netflix-btn">
  <span class="btn-text">NETFLIX</span>
  <span class="scan-lines"></span>
</button>
```

### CSS behavior
```css
.netflix-btn {
  background: #17151e;
  color: #e50914;
  border: 0;
  letter-spacing: 3px;
  transition: .35s ease;
}

.netflix-btn:hover {
  color: #fff;
  background: #e50914;
  box-shadow: 0 0 30px #e50914;
}
```

The video code panels are too small to recover every original declaration reliably. The project implements the visible interaction with CSS pseudo-elements, gradients, keyframes and a small JavaScript click toggle.

## Features

- Netflix-inspired red glowing hover button.
- Vertical scan-line / glitch stripe reveal.
- Moving highlight sweep.
- Smooth background, text and glow transitions.
- Click to pin the active animation; click again to reset.
- Keyboard focus support.
- Responsive tutorial layout with HTML/CSS source panels.
- Like, Save and Share demo actions.
- Reduced-motion support.
- No dependencies or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
netflix-button-animation/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

This is a functional recreation of the button shown in the video. The visible source structure and behavior are reproduced, but it is not claimed to be the creator's verbatim complete source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
