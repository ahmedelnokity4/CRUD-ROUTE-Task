# Product CRUD

A small product manager for practicing CRUD operations (create, read, update, delete) with vanilla JavaScript. Built as a practice task for Route.

## Features

- Add a product with a name, price, category, description and image
- Edit and delete products from their cards
- Search by name while typing
- Toast messages after adding and updating
- Products are saved in `localStorage`, so they are still there after a refresh

## Built with

HTML, vanilla JavaScript, Bootstrap 5 and Font Awesome.

## Run it

1. Clone the repository.
2. Create a folder called `imgs` next to `index.html` and put your product images in it. The page saves only the file name and loads the image from that folder. Products added without an image use `imgs/Beauty Of Nature.jpg`.
3. Open `index.html` in a browser.

| File | What it does |
|---|---|
| `index.html` | The form, search box and product area |
| `crud.js` | All the logic: storage, rendering, add, update, delete and search |
