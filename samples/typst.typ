#import "@preview/example:0.1.0": *
// comment
= Heading
== Subheading

Some *strong* and _emphasis_ text with `raw` code,
a link https://typst.app and a reference @intro.

- item one
+ numbered
/ Term: description

#let area(r) = calc.pi * r * r
#if area(2) > 10 [big] else [small]
#set text(lang: "ja", size: 12pt)
$ sum_(i=1)^n i = (n(n+1)) / 2 $ <eq>
