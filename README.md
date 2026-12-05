# skylighting-tmtheme

[Pandoc](https://pandoc.org) and [Quarto](https://quarto.org) highlighting themes, as [TextMate themes](https://macromates.com/manual/en/themes) (`.tmTheme`).

Pandoc and Quarto highlight code with [Skylighting](https://github.com/jgm/skylighting), and keep its themes as JSON `.theme` files. This tool converts them for [Typst](https://typst.app), [bat](https://github.com/sharkdp/bat) and other tools built on [syntect](https://github.com/trishume/syntect). Quarto's default themes, `arrow-light` and `arrow-dark`, are already converted in [`tmthemes/`](tmthemes).

## Using a converted theme

In Typst, pass the file to `raw`. Typst does not use the theme's text and background colours, so set them yourself:

```typst
#set raw(theme: "arrow-light.tmTheme")
#show raw: set text(fill: rgb("#003b4f"))
#show raw.where(block: true): set block(fill: rgb("#f1f3f5"), inset: 8pt, radius: 2pt)
```

## Converting a theme

The converter is written in [Emela](https://github.com/emela-lang/emela) and runs on [Bun](https://bun.sh). [mise](https://mise.jdx.dev) installs both from [`mise.toml`](mise.toml):

```sh
mise install
emela run -- path/to/my.theme > my.tmTheme
```

To get a `.theme` file, run `pandoc --print-highlight-style=tango > tango.theme`, or copy one of Quarto's from `pandoc/highlight-styles/` in the folder that `quarto --paths` prints.

## How kinds become scopes

Skylighting sorts code into about 30 kinds of token, such as Keyword and String, and a `.theme` colours each kind. TextMate grammars give each token a finer name called a scope instead. The kind-to-scope table in [`src/scopes.emel`](src/scopes.emel) decides which scopes take each kind's colour.

The colours come close to Pandoc's and Quarto's, but not always the same, because the two kinds of grammar split code differently. Where Skylighting's languages disagree on what a kind covers, the table follows Quarto 2, which gives each kind the same meaning in every language. The comments in the table explain each choice.

## Development

`emela test` checks that the themes in `themes/` convert to the files in `tmthemes/`, so after you change the table, convert them again or the tests fail.

`emela run -- compare` shows where the table disagrees with Quarto 2 or Pandoc, using the code in [`samples/`](samples). It colours each sample in Typst with a theme that gives every kind its own colour, reads the colours back as kinds, and compares them with the kinds the reference gives. `mise.toml` pins the versions of Typst, Pandoc and Quarto 2, because a new version can sort code differently. `--help` lists the options.

## License

MIT License. See [LICENSE](LICENSE).

The themes in `themes/` come from Quarto 1, and the tables in `src/quarto_captures.emel` from Quarto 2. Both are under the MIT License and keep their own copyright notices.
