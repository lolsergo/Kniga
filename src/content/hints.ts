import { beforeClassLoader } from "@/content/part1-front";
import { afterClassLoader } from "@/content/part1-rest";
import { taskHints } from "@/content/part1-tasks";
import { part2Front } from "@/content/part2-front";
import { part2Rest } from "@/content/part2-rest";

export type NoteTone = "csharp" | "extra" | "why";

export type Block =
  | { kind: "p"; text: string }
  | { kind: "items"; items: { title: string; text: string }[] }
  | {
      kind: "phases";
      phases: {
        title: string;
        text: string;
        points?: { title: string; text: string }[];
      }[];
    }
  | { kind: "code"; code: string; caption?: string }
  | { kind: "note"; tone: NoteTone; title: string; text: string }
  | { kind: "table"; caption?: string; headers: string[]; rows: string[][] };

export type Section = {
  id: string;
  heading: string;
  blocks: Block[];
};

export type Hint = {
  id: string;
  group: string;
  title: string;
  block: string;
  tags: string[];
  summary: string;
  /** Текст для поиска, если его нет среди видимых блоков. */
  indexText?: string;
  sections: Section[];
};

export const classLoaderHint: Hint = {
  id: "classloader",
  group: "Платформа",
  title: "ClassLoader",
  block: "Java, часть 1 · теория 7",
  tags: ["JVM", "загрузка", "байткод"],
  summary: "ClassLoader (загрузчик классов) — это компонент JVM, который отвечает за поиск, загрузку и подготовку классов к выполнению. Проще говоря: ClassLoader…",
  sections: [
    {
      id: "s1",
      heading: "Суть",
      blocks: [
          { kind: "p", text: "ClassLoader (загрузчик классов) — это компонент JVM, который отвечает за поиск, загрузку и подготовку классов к выполнению. Проще говоря: ClassLoader загружает файл .class в память JVM. Без него JVM просто не знает, где находится нужный класс." },
      ],
    },
    {
      id: "s2",
      heading: "Зачем нужен ClassLoader?",
      blocks: [
          { kind: "p", text: "Представьте, что вы запускаете программу:" },
          { kind: "code", code: "public class Main {\npublic static void main(String[]args) {\nUser user = new User();\n}\n}" },
          { kind: "p", text: "Когда JVM встречает строку" },
          { kind: "code", code: "new User();" },
          { kind: "p", text: "она должна ответить на вопрос: \"А где находится класс User?\" Именно этим занимается ClassLoader. Он: находит файл User.class ; загружает его в память; проверяет корректность байт-кода; делает класс доступным для выполнения." },
      ],
    },
    {
      id: "delegation",
      heading: "Какие бывают ClassLoader?",
      blocks: [
          { kind: "p", text: "В современных версиях Java используются три основных загрузчика. Bootstrap ClassLoader │ ▼ Platform ClassLoader │ ▼ Application ClassLoader Каждый загрузчик имеет родителя. Если он не может найти нужный класс самостоятельно, то передает поиск родительскому загрузчику. Это называется Parent Delegation Model (модель делегирования родителю). Bootstrap ClassLoader Это базовый загрузчик классов JVM. Он загружает основные классы стандартной библиотеки Java из базового модуля java.base , без которых JVM не сможет работать. Например: Object" },
      ],
    },
    {
      id: "s4",
      heading: "String",
      blocks: [
          { kind: "p", text: "System Integer ArrayList HashMap Bootstrap ClassLoader реализован не на Java, а на нативном коде JVM, поэтому он не является обычным объектом ClassLoader . Platform ClassLoader Загружает классы стандартной библиотеки Java, которые не входят в модуль java.base . Например: java.sql java.xml java.desktop Обычно разработчики не взаимодействуют с ним напрямую. Application ClassLoader Это загрузчик пользовательского приложения. Он загружает: классы вашего приложения; внешние библиотеки; зависимости, находящиеся в Classpath (например, подключенные через Maven или Gradle). Например: com.company.User com.company.Main org.springframework..." },
      ],
    },
    {
      id: "s5",
      heading: "Как происходит загрузка класса?",
      blocks: [
          { kind: "p", text: "Когда JVM находит нужный класс, происходит несколько этапов. Загрузка (Loading) ClassLoader ищет файл .class и загружает его в память. Связывание (Linking) На этом этапе JVM подготавливает класс к работе. Связывание состоит из трех частей: Проверка (Verification) JVM убеждается, что байт-код корректный и безопасный. Подготовка (Preparation) Для статических переменных выделяется память и присваиваются значения по умолчанию. Например:" },
          { kind: "code", code: "static int number;" },
          { kind: "p", text: "После подготовки:" },
          { kind: "code", code: "number = 0;" },
          { kind: "p", text: "Разрешение (Resolution) Символьные ссылки заменяются на реальные ссылки в памяти. Инициализация (Initialization) Теперь выполняются: статические блоки; присваивание значений статическим переменным. Например:" },
          { kind: "code", code: "static int number = 10;\nstatic {\nSystem.out.println(\"Class initialized\");\n}" },
          { kind: "p", text: "Именно на этом этапе выполнится этот код." },
      ],
    },
    {
      id: "s6",
      heading: "Как работает делегирование?",
      blocks: [
          { kind: "p", text: "Допустим, JVM нужно загрузить класс" },
      ],
    },
    {
      id: "s7",
      heading: "String",
      blocks: [
          { kind: "p", text: "Процесс будет выглядеть так: Application ClassLoader │ ▼ Platform ClassLoader │ ▼ Bootstrap ClassLoader │ ▼ Нашел String ✔ А если нужно загрузить com.company.User то получится так: Application ClassLoader │ ▼ Bootstrap → не нашел │ Platform → не нашел │ Application → нашел ✔ Такой механизм защищает системные классы от случайной или намеренной подмены." },
      ],
    },
    {
      id: "phases",
      heading: "Как класс становится живым",
      blocks: [
        { kind: "p", text: "Когда файл найден, JVM проводит класс через этапы. Значение статического поля появляется на initialization." },
        {
          kind: "phases",
          phases: [
            { title: "Loading", text: "ClassLoader ищет .class и загружает байты в память." },
            {
              title: "Linking",
              text: "Класс готовят к работе. Ваш код ещё не выполняется.",
              points: [
                { title: "Verification", text: "Байткод корректен и не нарушает правила JVM." },
                { title: "Preparation", text: "Статическим полям пишут значения по умолчанию (0, false, null), не ваши литералы." },
                { title: "Resolution", text: "Символические ссылки становятся прямыми; часть работы откладывается до первого использования." }
              ]
            },
            { title: "Initialization", text: "Выполняются инициализаторы статических полей и блоки static." }
          ]
        },
        {
          kind: "code",
          caption: "Присваивание 10 и печать — это initialization, не preparation.",
          code: `static int number = 10;
static {
    System.out.println("Class initialized");
}`
        }
      ]
    },
    {
      id: "csharp",
      heading: "Рядом с C#",
      blocks: [
        { kind: "note", tone: "csharp", title: "AssemblyLoadContext", text: "Ближайший родственник — загрузка сборок. Java грузит отдельный класс, C# — сборку целиком." }
      ]
    },
  ],
};

export function hintText(hint: Hint) {
  const parts: string[] = [
    hint.group,
    hint.title,
    hint.block,
    hint.summary,
    hint.tags.join(" "),
    hint.indexText ?? "",
  ];

  for (const section of hint.sections) {
    parts.push(section.heading);
    for (const block of section.blocks) {
      if (block.kind === "p" || block.kind === "code") {
        parts.push(block.kind === "p" ? block.text : block.code);
      } else if (block.kind === "note") {
        parts.push(block.title, block.text);
      } else if (block.kind === "items") {
        for (const item of block.items) {
          parts.push(item.title, item.text);
        }
      } else if (block.kind === "phases") {
        for (const phase of block.phases) {
          parts.push(phase.title, phase.text);
          for (const point of phase.points ?? []) {
            parts.push(point.title, point.text);
          }
        }
      } else {
        parts.push(...block.headers, ...block.rows.flat());
        if (block.caption) {
          parts.push(block.caption);
        }
      }
    }
  }

  return parts.join("\n").toLowerCase();
}

export function notesLabel(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count} тема`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} темы`;
  }
  return `${count} тем`;
}

export const hints: Hint[] = [
  ...taskHints,
  ...beforeClassLoader,
  classLoaderHint,
  ...afterClassLoader,
  ...part2Front,
  ...part2Rest,
];
