<div align="center">

# ARX, the site

**Build behind walls.**

One site for every ARX product, in English and Persian.

</div>

---

Eight products, eight towers of one fortress. Open a product and the drawing turns until its tower faces you.

| Path | What it holds |
| --- | --- |
| `products.mjs` | Every product: name, state, texts, pictures |
| `build.mjs` | Builds the pages into `dist/`. No packages needed |
| `public/` | Style, the drawing, fonts and pictures |

```sh
node build.mjs
```

The version and the last change of each product are read from GitHub when the page opens. Fonts are under the OFL; everything else is under the MIT licence.
