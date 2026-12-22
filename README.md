# Thomistic Dispositions

A static site built with [Eleventy](https://www.11ty.dev/). Needs Node 18 or later.

    npm install
    npm start        # preview at http://localhost:8080
    npm run build    # writes the finished site to _site/

## Adding content

- **Refutation:** copy a file in `src/refutations/`. `kind` is `answered` or `refuted`.
- **Syllogism:** copy a file in `src/syllogisms/`.
- **Note:** copy a file in `src/notes/`.
- **Book:** add an entry to `src/_data/books.json`. Use the topic `general` for a work that covers everything, and add `"link"` to make the title clickable.

Topics, note categories and the site name are in `src/_data/site.json`. The menu, lists and search update themselves. A misspelled topic or category stops the build and names the file.

Entries show a "Draft" line until you set `checked: true`, once their citations have been verified.

Picture captions and credits are in `src/_data/pictures.json`.
