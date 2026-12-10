const INDENT = "    ";

export type TextEdit = {
  value: string;
  selectionStart: number;
  selectionEnd: number;
};

export function editJavaCode(
  value: string,
  selectionStart: number,
  selectionEnd: number,
  key: string,
  shiftKey: boolean,
): TextEdit | null {
  if (key === "Tab") {
    return shiftKey
      ? outdent(value, selectionStart, selectionEnd)
      : indent(value, selectionStart, selectionEnd);
  }
  if (key === "Enter" && selectionStart === selectionEnd) {
    return breakLine(value, selectionStart);
  }
  if (key === "}" && selectionStart === selectionEnd) {
    return closeBrace(value, selectionStart);
  }
  return null;
}

function indent(value: string, start: number, end: number): TextEdit {
  if (start === end) {
    const lineStart = value.lastIndexOf("\n", start - 1) + 1;
    const column = start - lineStart;
    const pad = INDENT.length - (column % INDENT.length);
    return insert(value, start, end, " ".repeat(pad));
  }
  return mapLines(value, start, end, (line) => INDENT + line);
}

function outdent(value: string, start: number, end: number): TextEdit {
  return mapLines(value, start, end, (line) => {
    if (line.startsWith("\t")) {
      return line.slice(1);
    }
    const spaces = line.match(/^ {1,4}/)?.[0].length ?? 0;
    return line.slice(spaces);
  });
}

function breakLine(value: string, caret: number): TextEdit {
  const lineStart = value.lastIndexOf("\n", caret - 1) + 1;
  const lineEnd = indexOfLineEnd(value, caret);
  const before = value.slice(lineStart, caret);
  const after = value.slice(caret, lineEnd);
  const base = leadingWhitespace(before);
  const opensBlock = /\{\s*$/.test(before);
  const closesBlock = /^\s*\}/.test(after);
  if (opensBlock && closesBlock) {
    const middle = `\n${base}${INDENT}`;
    const inserted = `${middle}\n${base}`;
    return {
      value: value.slice(0, caret) + inserted + value.slice(caret),
      selectionStart: caret + middle.length,
      selectionEnd: caret + middle.length,
    };
  }
  const extra = opensBlock ? INDENT : "";
  return insert(value, caret, caret, `\n${base}${extra}`);
}

function closeBrace(value: string, caret: number): TextEdit | null {
  const lineStart = value.lastIndexOf("\n", caret - 1) + 1;
  const lineEnd = indexOfLineEnd(value, caret);
  if (!/^[\t ]*$/.test(value.slice(lineStart, caret))) {
    return null;
  }
  const indent = indentOfMatch(value, lineStart);
  const nextLine = `${indent}}${value.slice(caret, lineEnd)}`;
  const next = value.slice(0, lineStart) + nextLine + value.slice(lineEnd);
  const cursor = lineStart + indent.length + 1;
  return { value: next, selectionStart: cursor, selectionEnd: cursor };
}

function indentOfMatch(value: string, lineStart: number) {
  let depth = 0;
  let quote: '"' | "'" | null = null;
  for (let index = lineStart - 1; index >= 0; index -= 1) {
    const char = value[index];
    if (quote) {
      if (char === quote && value[index - 1] !== "\\") {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === "}") {
      depth += 1;
    } else if (char === "{") {
      if (depth === 0) {
        const start = value.lastIndexOf("\n", index - 1) + 1;
        return leadingWhitespace(value.slice(start, index));
      }
      depth -= 1;
    }
  }
  return "";
}

function mapLines(
  value: string,
  start: number,
  end: number,
  change: (line: string) => string,
): TextEdit {
  const from = value.lastIndexOf("\n", start - 1) + 1;
  let until = end;
  if (until > start && value[until - 1] === "\n") {
    until -= 1;
  }
  const to = indexOfLineEnd(value, until);
  const lines = value.slice(from, to).split("\n");
  const nextLines = lines.map(change);
  const nextBlock = nextLines.join("\n");
  const next = value.slice(0, from) + nextBlock + value.slice(to);

  const mapIndex = (index: number) => {
    if (index <= from) {
      return index;
    }
    if (index >= to) {
      return from + nextBlock.length + (index - to);
    }
    let oldPos = from;
    let newPos = from;
    for (let line = 0; line < lines.length; line += 1) {
      const oldLine = lines[line];
      const newLine = nextLines[line];
      const boundary = oldPos + oldLine.length;
      if (index <= boundary) {
        const within = index - oldPos;
        const shift = newLine.length - oldLine.length;
        return newPos + Math.max(0, within + shift);
      }
      oldPos = boundary + 1;
      newPos += newLine.length + 1;
    }
    return from + nextBlock.length;
  };

  return {
    value: next,
    selectionStart: mapIndex(start),
    selectionEnd: mapIndex(end),
  };
}

function insert(value: string, start: number, end: number, text: string): TextEdit {
  const caret = start + text.length;
  return {
    value: value.slice(0, start) + text + value.slice(end),
    selectionStart: caret,
    selectionEnd: caret,
  };
}

function leadingWhitespace(text: string) {
  return text.match(/^[ \t]*/)?.[0] ?? "";
}

function indexOfLineEnd(value: string, index: number) {
  const end = value.indexOf("\n", index);
  return end === -1 ? value.length : end;
}
