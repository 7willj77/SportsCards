# The Card Society Production Site

This is a fully editable HTML/CSS/JS rebuild of the approved black-and-gold mock-up.

## Files

- `index.html` - page structure
- `assets/styles.css` - full visual design
- `assets/script.js` - editable show and review data, mobile menu, card rendering

## Edit upcoming shows

Open `assets/script.js` and change the `shows` array.

```js
const shows = [
  {
    label: "Upcoming",
    title: "Friday Night",
    emphasis: "Breaks",
    kit: "kit-blue",
    player: "Friday",
    signature: "TCS"
  }
];
```

Available kit classes:

- `kit-red`
- `kit-blue`
- `kit-sky`
- `kit-white`
- `kit-gold`

## Edit reviews

Open `assets/script.js` and change the `reviews` array.

## Main links

The Whatnot URL is stored in `assets/script.js` as `WHATNOT_URL`.

The selling and chase enquiry buttons are currently mailto links in `index.html`.
Replace `hello@thecardsociety.co.uk` with the correct email address when ready.

## Running locally

Open `index.html` in a browser.
