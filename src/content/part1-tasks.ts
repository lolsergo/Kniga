import type { Hint } from "@/content/hints";

const block = "Java, часть 1 · синтаксис";

export const taskHints: Hint[] = [
  {
    id: "task-structure",
    group: "Синтаксис",
    title: "Структура программы",
    block,
    tags: ["main", "класс", "файл"],
    summary:
      "Запускаемая программа — это класс в файле .java. Точка входа public static void main. Имя public-класса совпадает с именем файла.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Структура java программы (ознакомиться)" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "В Java нет «свободных» функций на уровне файла. Всё, что выполняется, лежит внутри класса. JVM при старте ищет метод с фиксированной сигнатурой main и начинает с него. Пока main не вызвал другие методы, они просто лежат в классе и сами не запускаются.",
          },
          {
            kind: "p",
            text: "Файл с исходником имеет расширение .java. В нём может быть один public-класс, и его имя обязано совпасть с именем файла, включая регистр. Рядом в том же файле допустимы классы без public, но второй public class запрещён.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Класс",
                text: "Единица компиляции и контейнер для методов и полей. Имя public-класса и имя файла — одно и то же: Main → Main.java, App → App.java.",
              },
              {
                title: "Точка входа",
                text: "Сигнатура фиксирована: public static void main(String[] args). Имя main, не print и не start. Метод с другим именем создать можно, но JVM его точкой входа не сделает.",
              },
              {
                title: "static у main",
                text: "Объекта ещё нет, поэтому метод статический. JVM вызывает его у класса, без new.",
              },
              {
                title: "args",
                text: "Массив строк — аргументы командной строки. Даже если аргументов нет, параметр в сигнатуре остаётся.",
              },
              {
                title: "System.out.println",
                text: "Не ключевое слово языка, а вызов метода: объект out у класса System, метод println печатает строку и перевод строки.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Почему файл и класс связаны",
            text: "Компилятор ищет public-класс по имени файла. Если файл Hello.java, а внутри public class Main, компиляция упадёт. Класс без public может называться иначе, но так делают реже: обычно один файл — один осмысленный тип.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Файл называется Main.java. Иначе public class Main не скомпилируется.",
            code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}`,
          },
          {
            kind: "p",
            text: "Компиляция: javac Main.java. Запуск: java Main (без .class и без .java). JVM загружает класс Main и вызывает main.",
          },
          {
            kind: "code",
            caption: "Пустой main ничего не вызывает. Соседний метод сам не стартует.",
            code: `public class Main {
    static void greet() {
        System.out.println("привет");
    }

    public static void main(String[] args) {
        // greet() здесь не вызван — программа сразу завершится
    }
}`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Один public на файл",
                text: "Имя файла и имя public-класса совпадают. Второй public class в том же файле запрещён.",
              },
              {
                title: "Точка входа одна",
                text: "JVM стартует только main. Остальные методы нужно вызвать явно из main или из методов, которые main уже вызвал.",
              },
              {
                title: "Класс не обязан называться Main",
                text: "Подойдут App, Hello, Program — главное, чтобы файл назывался так же: App.java, Hello.java.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "Несколько классов без public",
            text: "В одном файле можно держать вспомогательные package-private классы рядом с public. На практике чаще выносят каждый тип в свой файл — так проще искать и рефакторить.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Файл не обязан называться как класс",
            text: "В C# несколько public-классов живут в одном Program.cs, имя файла ни на что не влияет. Точку входа можно не объявлять: top-level statements сами становятся Main. В Java класс, файл и main написаны явно.",
          },
        ],
      },
    ],
  },
  {
    id: "task-variables",
    group: "Синтаксис",
    title: "Переменные",
    block,
    tags: ["int", "String"],
    summary:
      "Объявление читается как «тип, имя, значение». int хранит само число. String — класс для текста, имя типа пишется с большой буквы.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Типы данных Задача: Создать переменные age, name, вывести в консоль." },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Переменная в Java не существует, пока не назван тип. Слева тип, потом имя, потом значение: int age = 25. Тип фиксирует, что можно хранить и какие операции допустимы. Без типа объявление не скомпилируется.",
          },
          {
            kind: "p",
            text: "Есть два мира: примитивы и ссылочные типы. Примитив хранит само значение. Ссылочный тип хранит ссылку на объект в куче. int — примитив. String — класс, хотя строки пишут литералами в кавычках.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "int",
                text: "Примитив на 4 байта. В переменной лежит само число, не объект. Методов у int нет. Для обычных целых берут int, не Integer.",
              },
              {
                title: "String",
                text: "Класс. Пишется с большой буквы. Маленькое string не компилируется: такого типа в Java нет.",
              },
              {
                title: "Кавычки",
                text: "Текст — в двойных: \"Анна\". Одинарные — это один char: 'A'. Смешивать нельзя.",
              },
              {
                title: "Объявление и присваивание",
                text: "Можно сразу: int age = 25. Или раздельно: int age; age = 25. До первого присваивания локальную переменную читать нельзя — компилятор это проверит.",
              },
              {
                title: "Имена",
                text: "Стиль — camelCase: userName, totalCount. Имя не может начинаться с цифры. Ключевые слова (int, class, return) именами не бывают.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Почему тип слева",
            text: "Компилятор должен знать размер и набор операций до того, как переменной начнут пользоваться. Явный тип убирает догадки: age — целое, name — строка, и перепутать их присваиванием нельзя.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Число и текст: примитив и класс рядом.",
            code: `int age = 25;
String name = "Анна";
System.out.println(age);
System.out.println(name);`,
          },
          {
            kind: "code",
            caption: "Склейка строк через +. Число при этом превращается в текст.",
            code: `int age = 25;
String line = "возраст " + age;
System.out.println(line);`,
          },
          {
            kind: "code",
            caption: "Локальную переменную нельзя читать до присваивания.",
            code: `int score;
// System.out.println(score); // не скомпилируется
score = 10;
System.out.println(score);`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Тип обязателен",
                text: "var в старых учебных примерах часто не используют: явно пишут int, String, boolean. С Java 10 локальный var есть, но тип всё равно выводится из правой части.",
              },
              {
                title: "String — не примитив",
                text: "У строки есть методы: length(), toUpperCase(), equals(...). У int методов нет.",
              },
              {
                title: "Сравнение строк",
                text: "Для текста берут equals, не ==. == сравнивает ссылки, equals — содержимое.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "Integer появится позже",
            text: "Integer — объект-обёртка вокруг int. Нужен коллекциям и дженерикам: List<Integer>. Пока хватает примитива int age = 25. Автоупаковка сама превратит 25 в Integer, когда это потребуется.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "string с маленькой буквы не скомпилируется",
            text: "Схема объявления та же: тип слева, потом имя и значение. В C# string — нормальное имя, псевдоним System.String, интерполяция пишется как $\"возраст {age}\". В Java склейка выглядит как \"возраст \" + age. Печать — System.out.println, не Console.WriteLine.",
          },
        ],
      },
    ],
  },
  {
    id: "task-array",
    group: "Синтаксис",
    title: "Массивы",
    block,
    tags: ["массив", "for"],
    summary:
      "Массив int[] хранит фиксированное число элементов одного типа. Длина — поле length. println самого массива показывает не элементы, а ссылку.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Массивы Задача: Создать массив \u00001,2,3\u0000, вывести в консоль" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Массив — упорядоченная последовательность элементов одного типа с фиксированной длиной. Размер задаётся при создании и потом не растёт и не сжимается. Индексы начинаются с нуля: первый элемент — [0], последний — [length - 1].",
          },
          {
            kind: "p",
            text: "Скобки типа стоят у типа: int[], не у имени переменной. Это тип «массив целых», а не «переменная со скобками». Массив — объект: переменная хранит ссылку, сами ячейки лежат в куче.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Создание",
                text: "Литерал: int[] numbers = {1, 2, 3}. Или через new: int[] numbers = new int[3] — три ячейки с нулями по умолчанию.",
              },
              {
                title: "length",
                text: "Поле, не метод: numbers.length без скобок. Последний индекс — length - 1. Выход за границу даёт ArrayIndexOutOfBoundsException.",
              },
              {
                title: "Печать",
                text: "System.out.println(numbers) покажет тип и хеш вроде [I@1a2b3c, не элементы. Содержимое даёт цикл или Arrays.toString(numbers) из java.util.",
              },
              {
                title: "Два цикла",
                text: "for (int number : numbers) читает каждый элемент. Счётчик: for (int i = 0; i < numbers.length; i++) — когда нужен индекс.",
              },
              {
                title: "Один тип",
                text: "В int[] нельзя положить String. Для смеси типов массив не подходит — берут коллекции или свой класс.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Почему длина фиксирована",
            text: "Массив — непрерывный блок ячеек известного размера. Расширение «на месте» потребовало бы другого блока и копирования. Когда размер заранее неизвестен, используют List (ArrayList), а не «живой» массив.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Литерал и enhanced for: каждый элемент по очереди.",
            code: `int[] numbers = {1, 2, 3};
for (int number : numbers) {
    System.out.println(number);
}`,
          },
          {
            kind: "code",
            caption: "Счётчик нужен, когда важен индекс.",
            code: `int[] numbers = {10, 20, 30};
for (int i = 0; i < numbers.length; i++) {
    System.out.println(i + ": " + numbers[i]);
}`,
          },
          {
            kind: "code",
            caption: "Создание через new: ячейки заполняются значением по умолчанию.",
            code: `int[] scores = new int[3];
scores[0] = 5;
scores[1] = 7;
System.out.println(scores[2]); // 0`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "length без скобок",
                text: "У массива — поле length. У String — метод length(). Путать их — частая ошибка на старте.",
              },
              {
                title: "Индекс с нуля",
                text: "Для длины 3 допустимы 0, 1, 2. Обращение к [3] упадёт на выполнении.",
              },
              {
                title: "Массив не растёт",
                text: "Нужен четвёртый элемент — создают новый массив большего размера и копируют, либо сразу берут ArrayList.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "Arrays.toString",
            text: "import java.util.Arrays; и Arrays.toString(numbers) печатает [1, 2, 3]. Для отладки это удобнее самодельного цикла, но сам массив от этого «красивее» не становится — меняется только способ печати.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Length с большой буквы и foreach",
            text: "Объявление int[] numbers = {1, 2, 3} выглядит так же. Длина в C# — свойство Length, обход — foreach (int number in numbers). В Java на месте in стоит двоеточие. Прямая печать массива и там не показывает содержимое.",
          },
        ],
      },
    ],
  },
  {
    id: "task-if",
    group: "Синтаксис",
    title: "Условия и циклы",
    block,
    tags: ["if", "for", "boolean"],
    summary:
      "В скобках if и while стоит boolean. Число условием не является. Счётчик for переносится из C# почти без правки, foreach — нет.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Условия и циклы Задача: Создать условие если age > 18, вывести в консоль допуск, иначе недопуск" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Условие выбирает ветку кода. Цикл повторяет блок, пока выполняется правило. В скобках if, while и в середине for стоит выражение типа boolean: true или false. Число, строка или null условием не являются — в отличие от C и JavaScript.",
          },
          {
            kind: "p",
            text: "Сравнения дают boolean: age > 18, score == 0, name != null. Логические связки: && (и), || (или), ! (не). Ветки if / else if / else взаимоисключающие: сработает первая подходящая.",
          },
        ],
      },
      {
        id: "if-section",
        heading: "Условие — это boolean",
        blocks: [
          {
            kind: "p",
            text: "В скобках if нельзя поставить число «как в C». Нужно явное сравнение или переменная boolean. Порог бывает строгим: при age = 18 условие age > 18 ложно, выполнится else.",
          },
          {
            kind: "code",
            caption: "Строгое сравнение: 18 не больше 18.",
            code: `int age = 17;
if (age > 18) {
    System.out.println("допуск");
} else {
    System.out.println("недопуск");
}`,
          },
          {
            kind: "code",
            caption: "Несколько веток: сработает первая подходящая.",
            code: `int score = 75;
if (score >= 90) {
    System.out.println("отлично");
} else if (score >= 60) {
    System.out.println("зачёт");
} else {
    System.out.println("незачёт");
}`,
          },
          {
            kind: "items",
            items: [
              {
                title: "Скобки фигурные",
                text: "Даже для одной строки принято писать { }. Без них else легко «прилипнет» не к тому if.",
              },
              {
                title: "== и equals",
                text: "Для чисел и boolean — ==. Для объектов и строк содержимое сравнивают через equals.",
              },
              {
                title: "boolean, не bool",
                text: "Тип называется boolean. Отдельного bool в Java нет.",
              },
            ],
          },
        ],
      },
      {
        id: "loop",
        heading: "Счётчик и перебор",
        blocks: [
          {
            kind: "p",
            text: "Классический for: инициализация, условие, шаг. Переменная, объявленная в for, снаружи цикла не видна. while повторяет блок, пока условие истинно — снова нужен boolean.",
          },
          {
            kind: "code",
            caption: "Счётчик: 0, 1, 2.",
            code: `for (int i = 0; i < 3; i++) {
    System.out.println(i);
}`,
          },
          {
            kind: "code",
            caption: "while с явным условием.",
            code: `int n = 3;
while (n > 0) {
    System.out.println(n);
    n--;
}`,
          },
          {
            kind: "p",
            text: "Слова foreach в языке нет. Перебор массива или коллекции пишется for (int n : numbers) — двоеточие вместо in.",
          },
          {
            kind: "note",
            tone: "extra",
            title: "break и continue",
            text: "break выходит из текущего цикла сразу. continue переходит к следующей итерации, остаток тела пропускается. Для вложенных циклов break снимает только самый внутренний уровень.",
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Только boolean",
                text: "if (1) и while (\"\") не компилируются. Нужно сравнение или boolean-переменная.",
              },
              {
                title: "Граница цикла",
                text: "i < length, не i <= length, если индексы с нуля. Иначе будет лишняя итерация или выход за массив.",
              },
              {
                title: "Область видимости",
                text: "int i в заголовке for снаружи не существует. Нужен индекс после цикла — объявите переменную до for.",
              },
            ],
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "if и for почти те же",
            text: "Скобки, else и счётчик for переносятся без правки. Булев тип называется boolean, не bool. foreach (int n in numbers) превращается в for (int n : numbers). Условие в обоих языках не может быть числом.",
          },
        ],
      },
    ],
  },
  {
    id: "task-method",
    group: "Синтаксис",
    title: "Методы",
    block,
    tags: ["метод", "static"],
    summary:
      "Метод — член класса, не функция файла. Из static main вызывают другой static-метод или метод объекта, который уже создан.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Методы Задача: Создать метод сложения двух переменных типа int, вывести в консоль" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Метод — именованный блок кода внутри класса. У него есть имя, список параметров, тип результата и тело. Написать int sum(...) на уровне файла нельзя: метод всегда чей-то член.",
          },
          {
            kind: "p",
            text: "Тип перед именем — это то, что метод возвращает. Сумма двух int имеет тип int. Если возвращать нечего, пишут void. Вызов передаёт аргументы, получает результат (или ничего) и продолжает работу.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Сигнатура",
                text: "Модификаторы, тип результата, имя, параметры в скобках. Пример: static int sum(int a, int b).",
              },
              {
                title: "return",
                text: "Отдаёт значение туда, откуда метод вызвали, и сразу завершает метод. У void return без значения только выходит из метода.",
              },
              {
                title: "static рядом со static",
                text: "main статический, объекта ещё нет. Нестатический метод из него напрямую не вызвать: либо метод тоже static, либо сначала new и вызов у объекта.",
              },
              {
                title: "Вызов обязателен",
                text: "Пока main (или другой уже запущенный метод) не напишет sum(2, 3), метод sum просто лежит в классе. Соседство с main его не запускает.",
              },
              {
                title: "Параметры и аргументы",
                text: "В объявлении — параметры (имена и типы). В вызове — аргументы (конкретные значения). Типы должны совпасть: sum(\"a\", \"b\") для int-параметров не скомпилируется.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Зачем выносить в метод",
            text: "Повтор и ясность. Один раз описали правило — вызываете из разных мест. Печать и вычисление часто разводят: метод считает, вызывающий код решает, печатать ли результат.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Вызов sum(2, 3) печатает 5.",
            code: `public class Main {
    static int sum(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(sum(2, 3));
    }
}`,
          },
          {
            kind: "code",
            caption: "void ничего не возвращает — только делает работу.",
            code: `public class Main {
    static void greet(String name) {
        System.out.println("привет, " + name);
    }

    public static void main(String[] args) {
        greet("Анна");
    }
}`,
          },
          {
            kind: "code",
            caption: "Нестатический метод: сначала объект, потом точка.",
            code: `class Calculator {
    int sum(int a, int b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.sum(2, 3));
    }
}`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Тип результата",
                text: "Если метод обещал int, каждый путь должен сделать return с int (или бросить исключение). Забыли return — ошибка компиляции.",
              },
              {
                title: "Перегрузка",
                text: "Несколько методов с одним именем допустимы, если различаются параметрами: sum(int, int) и sum(double, double). Тип результата сам по себе перегрузку не различает.",
              },
              {
                title: "Не путать с полем",
                text: "Вызов всегда со скобками: sum(2, 3). Без скобок это было бы обращение к полю с именем sum, которого нет.",
              },
            ],
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Локальной функции внутри main нет",
            text: "Из static Main в C# тоже не вызвать метод экземпляра без объекта. Там можно объявить local function прямо внутри Main или спрятать класс за top-level statements. В Java метод остаётся членом класса.",
          },
        ],
      },
    ],
  },
  {
    id: "task-cat",
    group: "Синтаксис",
    title: "Класс и объект",
    block,
    tags: ["класс", "new", "поле"],
    summary:
      "Класс описывает поля и методы. new создаёт объект. Поле и метод читают через точку у переменной, не у имени класса.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Классы и объекты Задача: Создать класс Cat с полями name = “Мурка”, age = 8, и методом void makeSound() который выводит в консоль “Meow”, создать объект типа Cat, вывести в консоль поля объекта, вызвать у объекта метод makeSound()" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Класс — чертёж: какие поля есть у сущности и какие действия она умеет. Объект — конкретный экземпляр со своими значениями полей. Один класс User — много объектов user1, user2, каждый со своим name и year.",
          },
          {
            kind: "p",
            text: "Создание объекта — выражение new. Оно выделяет память в куче, вызывает конструктор и возвращает ссылку. Эту ссылку кладут в переменную и дальше работают через точку: user.name, user.hello().",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Поля",
                text: "Данные экземпляра. У каждого объекта своя копия (если поле не static). Тип поля указывают явно: String name; int year;",
              },
              {
                title: "Методы экземпляра",
                text: "Работают с полями этого объекта. Внутри метода поле можно читать по имени; снаружи — только через ссылку и точку.",
              },
              {
                title: "new и конструктор",
                text: "User user = new User() выделяет объект и вызывает конструктор. Своего конструктора нет — язык даёт пустой конструктор по умолчанию.",
              },
              {
                title: "Точка",
                text: "user.name читает поле этого объекта. User.name искал бы статическое поле класса и в примере без static не компилируется.",
              },
              {
                title: "Доступ без модификатора",
                text: "Поле и метод без private видны всему пакету, не только своему классу. Поэтому main из соседнего класса в том же пакете читает user.name.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Чужой класс вызывают через объект",
            text: "Сначала User user = new User(), потом user.hello(). Метод другого класса сам из main не стартует — нужна ссылка на объект и вызов через точку. Исключение — static-методы, их зовут у имени класса.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Класс без public можно оставить в том же файле, где лежит public class Main.",
            code: `class User {
    String name = "Анна";
    int year = 1998;

    void hello() {
        System.out.println("привет");
    }
}

public class Main {
    public static void main(String[] args) {
        User user = new User();
        System.out.println(user.name);
        System.out.println(user.year);
        user.hello();
    }
}`,
          },
          {
            kind: "code",
            caption: "Два объекта — два независимых набора полей.",
            code: `User a = new User();
User b = new User();
a.name = "Анна";
b.name = "Борис";
System.out.println(a.name);
System.out.println(b.name);`,
          },
          {
            kind: "code",
            caption: "Свой конструктор задаёт поля при создании.",
            code: `class User {
    String name;
    int year;

    User(String name, int year) {
        this.name = name;
        this.year = year;
    }
}

User user = new User("Анна", 1998);`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Класс ≠ объект",
                text: "Класс описывает устройство. Пока не сделали new, экземпляра нет (кроме разговора о static).",
              },
              {
                title: "Ссылка и объект",
                text: "Переменная user хранит ссылку. Присваивание User copy = user не клонирует объект — обе переменные указывают на один и тот же экземпляр.",
              },
              {
                title: "this",
                text: "Внутри экземпляра this — ссылка на себя. Нужна, когда параметр перекрывает имя поля: this.name = name.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "Один public-класс на файл",
            text: "User без public может жить в Main.java. Как только класс станет public class User, ему нужен отдельный файл User.java.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Без модификатора поле было бы private",
            text: "new User() и user.hello() пишутся так же, как new и вызов через точку в C#. Расходится доступ: в C# поле без модификатора закрыто, и user.name из другого класса не скомпилируется. Там данные обычно отдают свойством. Несколько public-классов в одном файле C# разрешает, Java — нет.",
          },
        ],
      },
    ],
  },
  {
    id: "task-interface",
    group: "Синтаксис",
    title: "Интерфейс",
    block,
    tags: ["interface", "implements"],
    summary:
      "Интерфейс называет методы без тела. Класс подключает его через implements и пишет публичную реализацию. Вызов идёт у объекта.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Интерфейсы Задача: Создать интерфейс Run с методом run(), который выводит в консоль например “могу бегать!”, имплементировать этот интерфейс классу Cat, вызвать у объекта cat метод run()" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Интерфейс — контракт: список методов без тела (в базовом учебном виде). Он говорит, что объект умеет, и не говорит, как. Класс, который implements интерфейс, обязан реализовать все его абстрактные методы.",
          },
          {
            kind: "p",
            text: "Класс расширяет один родительский класс через extends, но может реализовать несколько интерфейсов. Так разделяют «кем является» и «что умеет»: User extends Person implements Greet, Named.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Объявление",
                text: "interface Greet { void hello(); } Методы в интерфейсе по умолчанию public abstract — писать эти слова необязательно.",
              },
              {
                title: "implements",
                text: "class User implements Greet { ... }. Класс обещает предоставить реализацию. Несколько интерфейсов перечисляют через запятую.",
              },
              {
                title: "public у реализации",
                text: "Метод интерфейса уже публичный. В классе hello() без public не скомпилируется: доступ нельзя сузить.",
              },
              {
                title: "Ссылка типа интерфейса",
                text: "Greet greet = new User(); greet.hello(); Через такую ссылку видны только методы контракта. Поля и «лишние» методы класса User снаружи через Greet не доступны.",
              },
              {
                title: "Зачем так",
                text: "Код зависит от умения (Greet), а не от конкретного класса. Подставить другую реализацию можно, не переписывая вызывающий код.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Интерфейс не заменяет класс",
            text: "У интерфейса в классическом виде нет состояния экземпляра вроде обычных полей объекта. Данные и конструкторы живут в классе. Интерфейс фиксирует поведение, которое класс обязуется выполнить.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Контракт и реализация.",
            code: `interface Greet {
    void hello();
}

class User implements Greet {
    public void hello() {
        System.out.println("привет");
    }
}`,
          },
          {
            kind: "code",
            caption: "Вызов через тип интерфейса.",
            code: `public class Main {
    public static void main(String[] args) {
        Greet greet = new User();
        greet.hello();
    }
}`,
          },
          {
            kind: "code",
            caption: "Два интерфейса у одного класса.",
            code: `interface Greet {
    void hello();
}

interface Named {
    String name();
}

class User implements Greet, Named {
    public void hello() {
        System.out.println("привет");
    }

    public String name() {
        return "Анна";
    }
}`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "implements, не extends",
                text: "Класс к интерфейсу подключают словом implements. extends — для родительского класса (и для наследования интерфейса интерфейсом).",
              },
              {
                title: "Все методы",
                text: "Пока класс не абстрактный, он обязан реализовать каждый абстрактный метод интерфейса. Пропуск — ошибка компиляции.",
              },
              {
                title: "Вызов у объекта",
                text: "User user = new User(); user.hello(); Интерфейс сам по себе new Greet() не создаёт — нет экземпляра «чистого» интерфейса без класса-реализации.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "default-методы",
            text: "С Java 8 в интерфейсе можно написать метод с телом и словом default. Учебный минимум сначала осваивают на методах без тела: контракт чистый, реализация только в классе.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Там одно двоеточие на всё",
            text: "class User : Person, Greet сразу называет и базовый класс, и интерфейсы. Слов extends и implements нет. Реализация тоже public. Слово override в C# обязательно для virtual-метода класса. Метод интерфейса реализуется и без него.",
          },
        ],
      },
    ],
  },
  {
    id: "task-divide",
    group: "Синтаксис",
    title: "try и catch",
    block,
    tags: ["try", "catch", "ArithmeticException"],
    summary:
      "try выполняет код, который может сорваться. catch забирает управление, если тип исключения совпал. Целое деление на ноль бросает ArithmeticException, дробное — нет.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Исключения и их обработка Задача: Написать try-catch обработку деления числа на 0, должен отработать catch, вывести в консоль" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Исключение — сигнал, что операция сорвалась. Обычный поток выполнения прерывается. Если подходящий catch есть, управление переходит туда. Если нет — исключение летит выше по стеку вызовов и может завершить программу.",
          },
          {
            kind: "p",
            text: "Блок try окружает код, который может бросить исключение. catch указывает тип и что делать, если тип совпал. С момента исключения остаток try пропускается: строки после сбойной уже не выполнятся.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "try",
                text: "Здесь пишут опасный фрагмент. Не обязательно весь метод — только то, что реально может упасть и что вы готовы обработать.",
              },
              {
                title: "catch (Тип имя)",
                text: "Срабатывает, если выброшенное исключение совместимо с указанным типом. Переменная e (или другое имя) даёт доступ к сообщению и стеку.",
              },
              {
                title: "Только целые на ноль",
                text: "int или long, деление на 0 → ArithmeticException. double x = 10.0 / 0.0 получает Infinity и в catch не попадает.",
              },
              {
                title: "Иерархия типов",
                text: "catch (ArithmeticException e) ловит этот сбой точно. catch (Exception e) тоже поймает, потому что ArithmeticException — наследник Exception. Чем точнее тип, тем яснее намерение.",
              },
              {
                title: "Порядок catch",
                text: "Сначала частные типы, потом общие. Иначе широкий catch (Exception e) перехватит всё раньше, и узкий блок станет недостижимым.",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Зачем ловить",
            text: "Чтобы программа не умерла на ожидаемом сбое и чтобы показать понятное сообщение или выбрать запасной путь. Ловить «всё подряд» и молча глотать ошибку — плохая привычка: сбой скрывается, отладка усложняется.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Печатается сообщение из catch. Строка с result не выполняется.",
            code: `try {
    int result = 10 / 0;
    System.out.println(result);
} catch (ArithmeticException e) {
    System.out.println("Деление на ноль");
}`,
          },
          {
            kind: "code",
            caption: "Дробное деление на ноль исключения не бросает.",
            code: `double x = 10.0 / 0.0;
System.out.println(x); // Infinity`,
          },
          {
            kind: "code",
            caption: "Сообщение исключения можно прочитать.",
            code: `try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println(e.getMessage());
}`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Остаток try не выполняется",
                text: "После исключения управление сразу в catch (или выше). Код под сбойной строкой в том же try пропускается.",
              },
              {
                title: "Неверный тип не поймает",
                text: "catch (NullPointerException e) не перехватит ArithmeticException. Типы должны совпасть по иерархии.",
              },
              {
                title: "Это только начало",
                text: "checked-исключения, finally, try-with-resources и собственный throw разбираются отдельно. Здесь важен сам переход управления.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "ArithmeticException — unchecked",
            text: "Компилятор не заставляет писать try вокруг деления. Но на нуле программа всё равно упадёт, если catch нет. «Необязательно ловить» не значит «безопасно не ловить».",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "Другое имя того же случая",
            text: "Целое деление на ноль в C# бросает DivideByZeroException, дробное тоже даёт бесконечность. Запись try/catch та же. Компилятор C# не заставляет её писать: проверяемых исключений нет. ArithmeticException в Java к ним тоже не относится.",
          },
        ],
      },
    ],
  },
  {
    id: "task-collections",
    group: "Синтаксис",
    title: "List, Map и Set",
    block,
    tags: ["ArrayList", "HashMap", "HashSet"],
    summary:
      "List, Map и Set — интерфейсы. Обычные реализации — ArrayList, HashMap и HashSet. В коллекцию кладут объект, поэтому List<int> не компилируется.",
    sections: [
      {
        id: "pdf-task",
        heading: "Задача из конспекта",
        blocks: [
          { kind: "p", text: "Коллекции (базово – List(ArrayList), HashMap, Set. Остальные можно пока не трогать)" },
        ],
      },
      {
        id: "gist",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Коллекции хранят группы объектов, когда фиксированного массива мало: нужен рост, поиск по ключу или множество без повторов. List, Map и Set — интерфейсы из java.util. Они описывают операции. Конкретное хранение дают классы: ArrayList, HashMap, HashSet.",
          },
          {
            kind: "p",
            text: "Привычный стиль: переменную объявляют интерфейсом, создают реализацией — List<String> names = new ArrayList<>();. Так код опирается на контракт, а не на детали массива внутри ArrayList.",
          },
        ],
      },
      {
        id: "how",
        heading: "Как устроено",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "List и ArrayList",
                text: "Упорядоченный список, элементы доступны по индексу, повторы разрешены. ArrayList держит данные в массиве и наращивает его при необходимости. add дописывает в конец, get(i) читает по индексу, size() — текущая длина.",
              },
              {
                title: "Map и HashMap",
                text: "Словарь: ключ → значение. put кладёт пару, get читает по ключу. Чужого ключа нет — get вернёт null, а не исключение. Ключи уникальны: повторный put с тем же ключом заменит значение.",
              },
              {
                title: "Set и HashSet",
                text: "Множество без повторов и без гарантии порядка (у HashSet). Второй ids.add(1) ничего не добавляет, size() остаётся прежним. add возвращает false, если элемент уже был.",
              },
              {
                title: "Без примитивов",
                text: "List<int> не компилируется. Для чисел берут Integer, для double — Double. Автоупаковка превращает 1998 в Integer в вызове put или add.",
              },
              {
                title: "Дженерик",
                text: "List<String> фиксирует тип элементов на этапе компиляции. Случайно добавить Integer туда не выйдет. Алмаз <> справа просит компилятор взять тип слева: new ArrayList<>().",
              },
            ],
          },
          {
            kind: "note",
            tone: "why",
            title: "Интерфейс слева",
            text: "Если метод принимает List, ему всё равно, ArrayList это или LinkedList — важны add, get, size. Смена реализации остаётся локальной правкой в месте создания, а не по всему проекту.",
          },
        ],
      },
      {
        id: "example",
        heading: "Пример",
        blocks: [
          {
            kind: "code",
            caption: "Три коллекции рядом. Импорт — java.util.",
            code: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

List<String> names = new ArrayList<>();
names.add("Анна");
names.add("Борис");
System.out.println(names.get(0));
System.out.println(names.size());

Map<String, Integer> years = new HashMap<>();
years.put("Анна", 1998);
System.out.println(years.get("Анна"));

Set<Integer> ids = new HashSet<>();
ids.add(1);
ids.add(1);
System.out.println(ids.size()); // 1`,
          },
          {
            kind: "code",
            caption: "Обход списка enhanced for.",
            code: `List<String> names = new ArrayList<>();
names.add("Анна");
names.add("Борис");
for (String name : names) {
    System.out.println(name);
}`,
          },
          {
            kind: "code",
            caption: "get по отсутствующему ключу — null.",
            code: `Map<String, Integer> years = new HashMap<>();
years.put("Анна", 1998);
Integer missing = years.get("Борис");
System.out.println(missing); // null`,
          },
        ],
      },
      {
        id: "remember",
        heading: "Важно",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "size(), не length",
                text: "У коллекций метод size(). Поле length — у массивов. У строк — length().",
              },
              {
                title: "null из Map",
                text: "get может вернуть null и когда ключа нет, и когда ключ есть, а значение — null. Для проверки наличия ключа есть containsKey.",
              },
              {
                title: "Порядок",
                text: "ArrayList сохраняет порядок вставки. HashSet и HashMap порядок не обещают. Нужен порядок ключей — смотрят TreeMap / LinkedHashMap отдельно.",
              },
            ],
          },
          {
            kind: "note",
            tone: "extra",
            title: "Не путать List и массив",
            text: "У массива фиксированная длина и поле length, у ArrayList — динамический размер и методы. Литерала {1, 2, 3} для List нет: элементы добавляют через add или List.of(...) для неизменяемого списка.",
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          {
            kind: "note",
            tone: "csharp",
            title: "List в C# — это уже класс",
            text: "Java List ближе к IList, Java ArrayList ближе к классу List. Словарь называется Dictionary, не Map: индексатор по отсутствующему ключу бросает KeyNotFoundException, а не возвращает null. HashSet<int> хранит сам int. В Java в коллекцию попадает объект, поэтому вокруг числа нужна обёртка.",
          },
        ],
      },
    ],
  },
];
