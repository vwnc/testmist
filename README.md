# thomistic dispositions

a static site of refutations, syllogisms, books and notes in the school of st. thomas. built with [eleventy](https://www.11ty.dev/).

## run it

needs [node](https://nodejs.org/) 18 or later.

    git clone https://github.com/vwnc/testmist
    cd testmist
    npm install
    npm start

then open http://localhost:8080. `npm run build` writes the finished site to `_site/`.

## add to it

- **refutation, syllogism or note:** copy a file in `src/refutations/`, `src/syllogisms/` or `src/notes/`.
- **book:** add an entry to `src/_data/books.json`. use the topic `general` if it covers everything.
- **topics, categories, site name:** edit `src/_data/site.json`. a misspelled topic stops the build and names the file.

entries say "draft" until you set `checked: true`.

## credits

pictures: `src/_data/pictures.json`. fonts: gelasio and im fell english, sil open font license, in `src/fonts/`.
