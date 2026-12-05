// Host functions for the compare command. They use Bun's APIs (Bun.$ and HTMLRewriter), so they run only when Emela runs on Bun. Nothing here touches Bun until a function is called, so the converter still loads on Node.

// Runs a command and returns its exit code, standard output and standard error. The last argument is the AbortSignal that Emela passes to suspend functions.
export async function run(args) {
  const result = await Bun.$`${args}`.nothrow().quiet();
  return [String(result.exitCode), result.stdout.toString(), result.stderr.toString()];
}

// The text of the <code> element in `html`, in pieces, each with the label of the innermost <span> around it that has one: its class (Pandoc), or the colour of its style (Typst). Plain text has the label "".
export async function segments(html) {
  const pieces = [];
  const labels = [];
  await new HTMLRewriter()
    .on("code span", {
      element(el) {
        labels.push(label(el));
        el.onEndTag(() => {
          labels.pop();
        });
      },
    })
    .on("code", {
      text(chunk) {
        if (chunk.text === "") return;
        const current = labels.findLast((l) => l !== "") ?? "";
        const last = pieces.at(-1);
        // Text can arrive in several chunks, split anywhere, even inside an entity; join them before decoding
        if (last && last[1] === current) last[0] += chunk.text;
        else pieces.push([chunk.text, current]);
      },
    })
    .transform(new Response(html))
    .text();
  return pieces.map(([text, l]) => [decode(text), l]);
}

function label(el) {
  const cls = el.getAttribute("class");
  if (cls) return cls;
  const color = (el.getAttribute("style") ?? "").match(/color:\s*(#[0-9a-fA-F]+)/);
  return color ? color[1].toLowerCase() : "";
}

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(text) {
  return text.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[a-z]+);/g, (whole, name) => {
    if (name.startsWith("#x")) return String.fromCodePoint(parseInt(name.slice(2), 16));
    if (name.startsWith("#")) return String.fromCodePoint(parseInt(name.slice(1), 10));
    return NAMED[name] ?? whole;
  });
}
