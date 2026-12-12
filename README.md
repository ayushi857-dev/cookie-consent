# 🍪 Cookie Consent Banner

A cookie banner that slides up from the bottom, with Accept, Reject and Customise options. Choices are saved in `localStorage`, so the banner stays hidden after you decide.

![Cookie Consent screenshot](screenshot.png)

## ✨ Features
- Slide-up banner with a spinning cookie icon
- Accept all, Reject, or Customise
- Customise panel with animated toggle switches
- "Necessary" cookies are always on and locked
- Choice is saved, banner does not show again
- Toast message confirms your choice

## 🛠 Tech Stack
- HTML5, CSS3 (fixed positioning, keyframes, custom switches)
- Vanilla JavaScript (`localStorage` with `try/catch`)

## 🚀 How to Run
Open `index.html`. Accept or reject once, then reload to see the banner stay hidden.
To see the banner again, clear the site data or delete the `cookie-consent-v1` key.

## 📂 Structure
```
25-cookie-consent/
├── index.html
├── README.md
└── screenshot.png
```

## 🧠 What You Learn
- Creating a fixed banner that does not block the page
- Saving consent so the banner is shown only once
- Building toggle switches with pure CSS
