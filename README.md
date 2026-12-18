# Mario Kart 8 Item Randomizer (Web)

A browser-based Mario Kart 8 item randomizer that generates the number of times you need to click the item box. It is based on the original Android app and runs entirely in the browser.

## How to Use

1. Open the webpage.
2. Choose **Team** or **Solo**.
3. Use the generated grid as your pattern for clicking the item box.

Selecting **Team** generates values from `0` to `3`; selecting **Solo** generates values from `0` to `1`.

## How It Works

The page generates a 22-value grid: 18 values on three rows, followed by four values on the final row. Each mode controls the maximum value of the generated numbers:

- **Team:** 4 possible values per item
- **Solo:** 2 possible values per item

The displayed values are refreshed whenever you change modes.

## Original App Description

> The Mario Kart 8 game on switch has a random feature, but it a random assortment out of some pre-picked nintendo assortments. This generator generates the number of times you have to click each time, without a pattern. All using clever boolean math.

## Running Locally

This project is a static website. Open `index.html` directly in a browser or serve the project directory with a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` - Page structure and Team/Solo controls
- `index.js` - Random grid generation
- `style.css` - Layout and button styles
- `favicon.webp` - Site favicon

## License

See [LICENSE](LICENSE) for license information.