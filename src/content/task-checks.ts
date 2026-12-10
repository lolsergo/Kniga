export type TaskCheck = {
  id: string;
  label: string;
  ok: boolean;
};

const SKIP_NAMES = new Set(["if", "for", "while", "catch", "switch", "try"]);

export function stripJavaComments(code: string) {
  return code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
}

export const taskAssignments: Record<string, string> = {
  "task-structure":
    "Напиши public class с методом main и выведи из него любую строку.",
  "task-variables":
    "Объяви переменную int с числом и переменную String с текстом. Выведи обе в консоль.",
  "task-array":
    "Объяви массив int с несколькими числами и выведи элементы циклом или через Arrays.toString.",
  "task-if":
    "Напиши if со сравнением и ветку else. В каждой ветке что-нибудь напечатай.",
  "task-method":
    "Напиши метод с двумя параметрами int, который возвращает их сумму, и выведи результат.",
  "task-cat":
    "Опиши класс с полем String, полем int и методом void, который печатает строку. Создай объект, выведи поле и вызови метод.",
  "task-interface":
    "Опиши интерфейс с методом без параметров. Класс подключает его через implements, пишет public-реализацию с печатью и вызывает метод у объекта.",
  "task-divide":
    "В try раздели int на ноль. В catch поймай ArithmeticException и напечатай сообщение.",
  "task-collections":
    "Создай ArrayList и добавь элемент, HashMap и положи пару, и HashSet.",
};

export function checkTask(taskId: string, source: string): TaskCheck[] | null {
  const rule = RULES[taskId];
  if (!rule) {
    return null;
  }
  const code = stripJavaComments(source);
  return rule(code);
}

function hasMain(code: string) {
  return /public\s+static\s+void\s+main\s*\(\s*String\s*(?:\[\s*\]|\.\.\.)\s*[A-Za-z_]\w*\s*\)/.test(
    code,
  ) || /public\s+static\s+void\s+main\s*\(\s*String\s+[A-Za-z_]\w*\s*\[\s*\]\s*\)/.test(code);
}

function hasPrint(code: string) {
  return /System\.out\.print(?:ln|f)?\s*\(/.test(code);
}

function printsWord(code: string, word: string) {
  const re = new RegExp(
    `System\\.out\\.print(?:ln|f)?\\s*\\(([^)]*\\b${word}\\b[^)]*)\\)`,
  );
  return re.test(code);
}

function readBrace(code: string, open: number) {
  let depth = 0;
  for (let i = open; i < code.length; i += 1) {
    const char = code[i];
    if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        return code.slice(open + 1, i);
      }
    }
  }
  return null;
}

function bodiesAfter(code: string, signature: RegExp) {
  const bodies: string[] = [];
  const flags = signature.flags.includes("g") ? signature.flags : `${signature.flags}g`;
  const re = new RegExp(signature.source, flags);
  for (const match of code.matchAll(re)) {
    const from = match.index + match[0].length;
    const open = code.indexOf("{", from);
    if (open < 0) {
      continue;
    }
    const body = readBrace(code, open);
    if (body != null) {
      bodies.push(body);
    }
  }
  return bodies;
}

function twoIntMethods(code: string) {
  const found: string[] = [];
  const re = /\b([A-Za-z_]\w*)\s*\(([^)]*)\)\s*(?:throws\s+[\w.\s,]+)?\{/g;
  for (const match of code.matchAll(re)) {
    const name = match[1];
    if (SKIP_NAMES.has(name)) {
      continue;
    }
    const params = match[2].split(",").map((part) => part.trim()).filter(Boolean);
    const twoInts = params.length === 2 && params.every((part) => /^(?:final\s+)?int\s+[A-Za-z_]\w*$/.test(part));
    if (!twoInts || match.index == null) {
      continue;
    }
    const body = readBrace(code, code.indexOf("{", match.index));
    if (body != null) {
      found.push(body);
    }
  }
  return found;
}

const RULES: Record<string, (code: string) => TaskCheck[]> = {
  "task-structure": (code) => [
    {
      id: "class",
      label: "Есть public class",
      ok: /public\s+class\s+[A-Za-z_]\w*/.test(code),
    },
    {
      id: "main",
      label: "Есть public static void main(String[] args)",
      ok: hasMain(code),
    },
    {
      id: "print",
      label: "Есть System.out.println",
      ok: hasPrint(code),
    },
  ],
  "task-variables": (code) => {
    const intName = code.match(/\bint\s+([A-Za-z_]\w*)\s*=\s*-?\d+\s*;/)?.[1];
    const textName = code.match(/\bString\s+([A-Za-z_]\w*)\s*=\s*"(?:\\.|[^"\\])*"\s*;/)?.[1];
    return [
      {
        id: "int",
        label: "Объявлен int с числом",
        ok: intName != null,
      },
      {
        id: "string",
        label: "Объявлен String с текстом в кавычках",
        ok: textName != null,
      },
      {
        id: "print-int",
        label: "В консоль выводится числовая переменная",
        ok: intName != null && printsWord(code, intName),
      },
      {
        id: "print-string",
        label: "В консоль выводится строковая переменная",
        ok: textName != null && printsWord(code, textName),
      },
    ];
  },
  "task-array": (code) => [
    {
      id: "array",
      label: "Есть int[] со списком чисел в фигурных скобках",
      ok: /int\s*(?:\[\s*\]\s*[A-Za-z_]\w*|[A-Za-z_]\w*\s*\[\s*\])\s*=\s*(?:new\s+int\s*\[\s*\]\s*)?\{[^{}]*\d[^{}]*\}/.test(
        code,
      ),
    },
    {
      id: "show",
      label: "Элементы выводятся циклом или через Arrays.toString",
      ok: hasPrint(code) && (/\bfor\s*\(/.test(code) || /\bwhile\s*\(/.test(code) || /Arrays\.toString\s*\(/.test(code)),
    },
  ],
  "task-if": (code) => [
    {
      id: "compare",
      label: "В if есть сравнение",
      ok: /\bif\s*\([^)]*(?:>=|<=|==|!=|>|<)[^)]*\)/.test(code),
    },
    {
      id: "else",
      label: "Есть ветка else",
      ok: /\belse\b/.test(code),
    },
    {
      id: "prints",
      label: "Обе ветки что-нибудь печатают",
      ok: (code.match(/System\.out\.print(?:ln|f)?\s*\(/g) ?? []).length >= 2,
    },
  ],
  "task-method": (code) => {
    const bodies = twoIntMethods(code);
    return [
      {
        id: "method",
        label: "Есть метод с двумя параметрами int",
        ok: bodies.length > 0,
      },
      {
        id: "plus",
        label: "Внутри метода числа складываются",
        ok: bodies.some((body) => body.includes("+")),
      },
      {
        id: "print",
        label: "Результат выводится в консоль",
        ok: hasPrint(code),
      },
    ];
  },
  "task-cat": (code) => {
    const methods = bodiesAfter(code, /\bvoid\s+[A-Za-z_]\w*\s*\([^)]*\)/);
    return [
      {
        id: "class",
        label: "Есть объявление class",
        ok: /\bclass\s+[A-Za-z_]\w*/.test(code),
      },
      {
        id: "text",
        label: "Есть поле String с текстом",
        ok: /\bString\s+[A-Za-z_]\w*\s*=\s*"(?:\\.|[^"\\])*"\s*;/.test(code),
      },
      {
        id: "number",
        label: "Есть поле int с числом",
        ok: /\bint\s+[A-Za-z_]\w*\s*=\s*-?\d+\s*;/.test(code),
      },
      {
        id: "method",
        label: "Метод void печатает строку",
        ok: methods.some((body) => /System\.out\.print/.test(body)),
      },
      {
        id: "new",
        label: "Объект создан через new",
        ok: /\bnew\s+[A-Za-z_]\w*\s*\(/.test(code),
      },
      {
        id: "field",
        label: "В консоль выведено поле объекта",
        ok: /System\.out\.print(?:ln|f)?\s*\([^;]*\.[A-Za-z_]\w*/.test(code),
      },
      {
        id: "call",
        label: "У объекта вызван его метод",
        ok: /\.\s*(?!print(?:ln|f)?\b)[A-Za-z_]\w*\s*\(/.test(code),
      },
    ];
  },
  "task-interface": (code) => {
    const face = code.match(/\binterface\s+([A-Za-z_]\w*)/)?.[1];
    const method = code.match(/\bvoid\s+([A-Za-z_]\w*)\s*\(\s*\)\s*;/)?.[1];
    const bodies = method ? bodiesAfter(code, new RegExp(`\\bpublic\\s+void\\s+${method}\\s*\\(\\s*\\)`)) : [];
    return [
      {
        id: "interface",
        label: "Есть interface с методом без параметров",
        ok: face != null && method != null,
      },
      {
        id: "implements",
        label: "Класс подключает этот интерфейс через implements",
        ok: face != null && new RegExp(`\\bclass\\s+[A-Za-z_]\\w*[^{]*\\bimplements\\b[^{]*\\b${face}\\b`).test(code),
      },
      {
        id: "public",
        label: "public-реализация этого метода печатает",
        ok: bodies.some((body) => /System\.out\.print/.test(body)),
      },
      {
        id: "call",
        label: "Метод вызван у объекта",
        ok: method != null && new RegExp(`\\.\\s*${method}\\s*\\(`).test(code),
      },
    ];
  },
  "task-divide": (code) => {
    const catches = bodiesAfter(code, /catch\s*\(\s*ArithmeticException\s+[A-Za-z_]\w*\s*\)/);
    return [
      {
        id: "try",
        label: "Есть блок try",
        ok: /\btry\s*\{/.test(code),
      },
      {
        id: "div",
        label: "В try целое деление на ноль",
        ok: /\/\s*0+(?![\d.])/.test(code),
      },
      {
        id: "catch",
        label: "catch ловит ArithmeticException и печатает сообщение",
        ok: catches.some((body) => /System\.out\.print/.test(body)),
      },
    ];
  },
  "task-collections": (code) => [
    {
      id: "list",
      label: "Есть ArrayList и вызов add",
      ok: /\bnew\s+ArrayList\b/.test(code) && /\.add\s*\(/.test(code),
    },
    {
      id: "map",
      label: "Есть HashMap и вызов put",
      ok: /\bnew\s+HashMap\b/.test(code) && /\.put\s*\(/.test(code),
    },
    {
      id: "set",
      label: "Есть HashSet",
      ok: /\bnew\s+HashSet\b/.test(code),
    },
  ],
};
