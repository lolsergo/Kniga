import type { Question } from "./quiz.ts";

function multi(stageId: string, n: number, prompt: string, options: string[], answers: number[], why: string): Question {
  return { kind: "multi", stageId, id: `exam-${stageId}-${n}`, prompt, options, answers: [...answers].sort((a, b) => a - b), why };
}

/** Дополнительные экзаменационные вопросы: множественный выбор, в т.ч. «ничего». */
export const examMultiExtras: Record<string, Question[]> = {
  "oop": [
    multi("oop", 100, "Что относится к идее ООП?", ["Работа через объекты-экземпляры классов", "Классы описывают свойства и поведение", "ООП запрещает функции вообще в языке", "Объект — конкретный экземпляр", "Только процедурное разбиение файла", "Класс и объект — синонимы"], [0, 1, 3], "ООП строится на классах и объектах-экземплярах."),
    multi("oop", 101, "Отметьте типичные преимущества ООП из теории.", ["Читаемость сущностей", "Меньше копипасты однотипного", "Быстрее собирать крупный функционал", "Нулевое потребление памяти", "Объекты всегда дешевле int", "Нет недостатков"], [0, 1, 2], "Память как раз часто относят к минусам."),
    multi("oop", 102, "Что из списка неверно?", ["Объект потребляет больше памяти, чем простой примитив", "ООП всегда без минусов", "Класс задаёт шаблон", "Экземпляр несёт конкретные значения", "Можно моделировать сущности предметной области", "Память — возможный недостаток"], [1], "Минусы бывают."),
  ],
  "principles": [
    multi("principles", 100, "Какие принципы относят к классическому ООП?", ["Инкапсуляция", "Наследование", "Полиморфизм", "Абстракция", "Компиляция в машинный код", "Только goto"], [0, 1, 2, 3], "Четыре классических принципа."),
    multi("principles", 101, "Что верно про инкапсуляцию?", ["Скрывает внутренности за интерфейсом", "Поля часто делают private", "Обязательно запрещает любые методы", "Наследование — то же самое", "Полиморфизм заменяет инкапсуляцию", "Геттеры могут быть частью API"], [0, 1, 5], "Инкапсуляция — сокрытие и контролируемый доступ."),
    multi("principles", 102, "Какие из пунктов входят в классические принципы ООП?", ["Сборка мусора", "JIT", "ClassPath", "Maven", "Docker", "HTTP"], [], "Это не принципы ООП."),
  ],
  "wora": [
    multi("wora", 100, "Что обеспечивает кроссплатформенность Java?", ["Одинаковый байткод .class", "JVM на целевой ОС", "Компиляция сразу в чужой машинный код без JVM", "Переписывание исходников под каждую ОС", "javac", "Один и тот же .java на разных ОС"], [0, 1, 4, 5], "Байткод + JVM; исходник один."),
    multi("wora", 101, "Отметьте верную цепочку.", [".java → javac → .class → JVM → машинный код", "Сразу .exe без JVM", "Только интерпретация исходника", "Байткод зависит от Windows", "JVM не нужна", "macOS требует другой .java"], [0], "Классическая цепочка WORA."),
    multi("wora", 102, "Что неверно?", ["Байткод один и тот же", "Нужна JVM", "Без изменения исходника на разных ОС", "Обязательна перекомпиляция под каждую ОС вручную", "javac создаёт .class", "Идея «написано однажды — работает везде»"], [3], "Перекомпиляция под каждую ОС не нужна."),
  ],
  "tradeoffs": [
    multi("tradeoffs", 100, "Что обычно относят к плюсам Java?", ["Переносимость байткода", "Сборка мусора", "Богатая экосистема", "Меньше памяти, чем у C++ всегда", "Мгновенный старт без JVM", "Отсутствие потоков"], [0, 1, 2], "Память и старт JVM — скорее минусы/плата."),
    multi("tradeoffs", 101, "Отметьте типичные минусы Java из теории.", ["Тяжёлый старт из‑за JVM", "Слабее десктопный UI относительно серверной части", "Нет потоков", "Нельзя писать веб", "Нет сборки мусора", "Байткод не переносится"], [0, 1], "Старт JVM и десктопный UI."),
    multi("tradeoffs", 102, "Что из списка относят к плюсам Java?", ["Всегда меньше памяти, чем C++", "Нет виртуальной машины", "Отсутствие GC", "Запрет многопоточности", "Только Windows", "Нет байткода"], [], "Это не плюсы."),
  ],
  "jdk": [
    multi("jdk", 100, "Что добавляет JDK к среде запуска?", ["Компилятор javac", "Инструменты разработки", "Только JVM без инструментов", "Возможность компилировать .java", "Только исходники Spring", "Только браузер"], [0, 1, 3], "JDK = JRE + инструменты компиляции."),
    multi("jdk", 101, "Какие команды к чему?", ["java запускает", "javac компилирует", "javadoc документирует", "javac запускает программу", "java компилирует", "jar — архив классов"], [0, 1, 2, 5], "java/javac/javadoc/jar — разные роли."),
    multi("jdk", 102, "Отметьте неверное.", ["JRE умеет компилировать как JDK", "javac входит в JDK", "java запускает класс", "jar упаковывает классы", "JDK шире JRE", "Без JDK нельзя разрабатывать удобно"], [0], "JRE не заменяет компилятор JDK."),
  ],
  "task-structure": [
    multi("task-structure", 100, "Что обязательно для обычной точки входа Java-программы? Отметьте все верные.", ["Метод называется main", "Метод static", "Метод public", "Метод возвращает int", "Параметр обязательно String без массива", "Имя класса всегда Main"], [0, 1, 2], "Нужны public static void main и String[]."),
    multi("task-structure", 101, "Какие утверждения про public-класс в .java-файле верны?", ["Имя файла совпадает с именем public-класса", "В файле может быть несколько public-классов", "Package-private классы в том же файле допустимы", "public-класс можно назвать иначе, чем файл", "main обязан быть в каждом классе файла", "Файл без public-класса компилировать нельзя"], [0, 2], "Public-класс один и совпадает с именем файла; другие классы могут быть без public."),
    multi("task-structure", 102, "Какие утверждения верны про main и запуск?", ["main вызывается сам из соседних методов", "JVM печатает Hello без кода", "args нельзя оставить неиспользованным", "Без args программа не стартует никогда", "println запрещён в main", "Класс без main нельзя скомпилировать"], [], "Всё перечисленное неверно — ничего не отмечайте."),
  ],
  "task-variables": [
    multi("task-variables", 100, "Что верно про объявление текста в Java?", ["Тип пишут String", "Литерал в двойных кавычках", "Тип string с маленькой буквы", "Литерал в одинарных кавычках как строка", "Можно str name", "int хранит текст"], [0, 1], "String и двойные кавычки."),
    multi("task-variables", 101, "Какие типы здесь примитивы?", ["int", "boolean", "String", "Integer", "double", "Object"], [0, 1, 4], "String/Integer/Object — ссылочные."),
    multi("task-variables", 102, "Отметьте всё неверное про int age = 25;", ["В переменной лежит само число", "Это обязательно объект Integer", "Нужен new Integer", "Можно писать int age := 25", "Тип слева, значение справа", "Это примитив"], [1, 2, 3], "Верны только примитив, число в переменной и обычный синтаксис =."),
  ],
  "task-array": [
    multi("task-array", 100, "Что верно про массив int[] numbers в Java?", ["Длина — numbers.length", "length — метод length()", "Перебор элементов: for (int n : numbers)", "Пишут foreach (int n in numbers)", "Arrays.toString печатает элементы", "println(numbers) сам печатает все элементы"], [0, 2, 4], "length — поле; for-each с «:»; Arrays.toString."),
    multi("task-array", 101, "Какие записи про массив неверны?", ["numbers.Length", "numbers.length()", "for (int n in numbers)", "numbers.length", "for (int n : numbers)", "Массив — объект"], [0, 1, 2], "Формы вроде Length/foreach/in здесь неверны."),
    multi("task-array", 102, "Каким способом корректно узнать длину массива numbers?", ["numbers.size()", "numbers.count", "numbers.Count()", "numbers.getLength()", "numbers.length()", "Len(numbers)"], [], "Верный способ — поле length, его в списке нет."),
  ],
  "task-if": [
    multi("task-if", 100, "Что верно для if (age > 18) с ветками «допуск»/«недопуск»?", ["При age 19 печатается допуск", "При age 18 условие ложно", "elif есть в Java", "else ловит остальные случаи", "Сравнение age > 18 допускает 18", "Ветка else обязательна синтаксически"], [0, 1, 3], "18 не проходит >, else для остальных."),
    multi("task-if", 101, "Какие формы перебора массива numbers с элементом n верны?", ["for (int n : numbers)", "foreach (int n in numbers)", "for (int n in numbers)", "for n in numbers", "Обычный индексный for тоже возможен", "while обязателен"], [0, 4], "for-each с двоеточием или индексный for."),
    multi("task-if", 102, "Отметьте утверждения, которые для Java неверны.", ["Слово elif существует", "foreach — ключевое слово", "in в for-each вместо :", "else существует", "if существует", "Условие в круглых скобках"], [0, 1, 2], "elif/foreach/in — не Java."),
  ],
  "task-method": [
    multi("task-method", 100, "Что верно про метод в Java?", ["Объявляют внутри класса", "Из static main экземплярный метод зовут через объект или делают static", "Локальная функция внутри main разрешена", "Тип возврата суммы двух int — int", "Соседство с main само запускает метод", "void значит возвращает 0"], [0, 1, 3], "Метод в классе; вызов явный; sum возвращает int."),
    multi("task-method", 101, "Какие утверждения ложны?", ["Метод можно объявить вне класса", "static main сам вызывает все методы рядом", "sum(2,3) из main — явный вызов", "Возврат суммы двух int — String", "Метод обязан быть public", "Без вызова метод не выполнится"], [0, 1, 3, 4], "Ложны внеклассовое объявление, автозапуск, String-возврат и обязательный public."),
    multi("task-method", 102, "Какая запись описывает сигнатуру static int sum(int a, int b)?", ["void sum без return значения", "sum без параметров", "Обязательный throws", "Только private", "Возврат String", "Без имени метода"], [], "Правильная сигнатура в списке отсутствует."),
  ],
  "task-cat": [
    multi("task-cat", 100, "Что верно про объект User?", ["Создают через new User()", "Поле читают user.name", "Пишут User user = User()", "Поле без модификатора видно в пакете", "User.name всегда читает экземпляр", "hello() зовут без объекта, если метод экземплярный"], [0, 1, 3], "new, доступ через переменную, package-private."),
    multi("task-cat", 101, "Отметьте неверные записи.", ["User user = User();", "user.hello() после new", "Main.hello(user) обязательно", "String name в двойных кавычках", "string name", "Поле всегда private по умолчанию"], [0, 2, 4, 5], "Неверны вызов без new, обязательный Main.hello, string и «всегда private»."),
    multi("task-cat", 102, "Что из списка неверно про поля без модификатора?", ["Они package-private", "Они всегда private", "Они всегда public", "Их видит тот же пакет", "Их не видит чужой пакет без наследников/публичности", "Они требуют слово package"], [1, 2, 5], "Молчание — пакет, не private/public и не слово package."),
  ],
  "task-interface": [
    multi("task-interface", 100, "Что верно про интерфейс Greet?", ["Класс подключает implements Greet", "Реализация метода обычно public", "Пишут extends Greet для интерфейса", "class User extends Person implements Greet — допустимо", "Можно implements сразу несколько интерфейсов", "Интерфейс создают через new Greet()"], [0, 1, 3, 4], "implements, public реализация, extends+implements, много интерфейсов."),
    multi("task-interface", 101, "Отметьте ошибочные записи.", ["extends Greet для интерфейса", "implements Greet", "class User extends Person, Greet", ": Greet одной чертой", "public void hello() в реализации", "class User extends Person implements Greet"], [0, 2, 3], "Интерфейс — implements, не extends и не двоеточие."),
    multi("task-interface", 102, "Какой способ подключает интерфейс к классу?", ["Наследовать класс словом interface", "Только extends Object", "Сделать поле interface", "Удалить все методы", "Обязательный abstract у класса без implements", "Запрет public у методов реализации"], [], "Верный способ — implements — в списке нет."),
  ],
  "task-divide": [
    multi("task-divide", 100, "Что верно про деление на ноль?", ["int 10/0 — ArithmeticException", "double 10.0/0.0 — Infinity", "10/0 всегда компилируется в 0", "catch может поймать ArithmeticException", "У int нет исключения на ноль", "Infinity бывает у int"], [0, 1, 3], "Целое — исключение; double — Infinity."),
    multi("task-divide", 101, "Отметьте ложные утверждения.", ["10/0 даёт Infinity у int", "10.0/0.0 бросает ArithmeticException", "Тип исключения у 10/0 — ArithmeticException", "finally обязателен при делении", "Error вместо ArithmeticException обязателен", "double тоже всегда бросает"], [0, 1, 3, 4, 5], "Ложны почти все, кроме факта про ArithmeticException у int."),
    multi("task-divide", 102, "Какие варианты не являются результатом 10/0 для int?", ["Infinity", "NaN", "0", "null", "Пустая строка", "ArithmeticException — результат выражения без catch? нет, это исключение"], [0, 1, 2, 3, 4], "У int/0 нет Infinity/NaN/0/null/строки — будет исключение."),
  ],
  "task-collections": [
    multi("task-collections", 100, "Что верно?", ["List — интерфейс", "ArrayList — реализация List", "Map хранит пары ключ-значение", "HashSet реализует Set", "В List кладут сырые int без обёртки в старых и новых одинаково без ограничений", "Пишут new List<>()"], [0, 1, 2, 3], "Интерфейсы и реализации; new List нельзя."),
    multi("task-collections", 101, "Отметьте неверное.", ["new List<>()", "List и ArrayList — один класс", "Map и HashMap связаны как интерфейс и реализация", "Set — интерфейс", "ArrayList реализует List", "HashMap реализует Map"], [0, 1], "List нельзя new, и это не один класс с ArrayList."),
    multi("task-collections", 102, "Что верно про примитивы в классических generics-коллекциях?", ["List<int> в обычных generics до valhalla-фантазий как стандарт", "ArrayList хранит сырой int без Integer в классических generics", "new List<int>()", "Set<boolean>", "Map<int,int> без обёрток", "HashMap с int ключом без Integer"], [], "В классических generics нужны обёртки."),
  ],
  "jvm-memory": [
    multi("jvm-memory", 100, "Где что лежит?", ["Объект new — в Heap", "Локальные переменные кадра — в Stack", "Metaspace — метаданные классов", "Весь объект всегда только в Stack", "Stack хранит все объекты программы", "Heap очищает GC"], [0, 1, 2, 5], "Heap/Stack/Metaspace."),
    multi("jvm-memory", 101, "Отметьте неверное.", ["new кладёт объект в Stack", "Metaspace — часть Heap обязательно", "Кадр стека хранит адрес возврата", "Ссылка на объект может быть в Stack", "Heap общий для потоков в типичной модели", "GC работает с Heap"], [0, 1], "Объект не в Stack; Metaspace не часть кучи."),
    multi("jvm-memory", 102, "Где хранятся метаданные классов JVM?", ["Только Stack", "Только регистры CPU", "Только файл .java", "Только сеть", "Только GUI", "Только SQL"], [], "Metaspace в списке нет."),
  ],
  "gc": [
    multi("gc", 100, "Как GC понимает мусор?", ["Недостижим от GC roots", "Не счётчик ссылок как основной механизм", "Сразу при выходе из метода всегда", "Eden — область молодых объектов", "G1 — современный обычный выбор", "Мусор удаляют вручную delete"], [0, 1, 3, 4], "Трассировка, поколения, G1."),
    multi("gc", 101, "Что неверно?", ["Счётчик ссылок — главная модель HotSpot", "Новый объект сразу в Old Generation всегда", "Eden существует", "Survivor есть", "ZGC про короткие паузы", "CMS — уже история"], [0, 1], "Не счётчик и не сразу Old."),
    multi("gc", 102, "Отметьте верные про поколения.", ["Young generation", "Old generation", "Eden внутри молодых", "Metaspace чистит как обычный Young", "Все объекты вечны", "GC roots — стартовые точки обхода"], [0, 1, 2, 5], "Поколения и корни."),
  ],
  "primitives": [
    multi("primitives", 100, "Какие из этих примитивы Java?", ["byte", "short", "int", "Integer", "String", "boolean"], [0, 1, 2, 5], "Integer/String — не примитивы."),
    multi("primitives", 101, "Что верно про диапазоны/запись?", ["byte от -128", "long с суффиксом L", "int не имеет методов", "bool — имя примитива", "boolean — примитив", "У int есть .parseInt прямо на примитиве"], [0, 1, 2, 4], "bool нет; методы у Integer."),
    multi("primitives", 102, "Какой размер у int в Java?", ["int всегда 2 байта", "int — 1 байт", "boolean занимает ровно 1 бит по спецификации языка как гарантированный размер хранения", "char — 1 байт", "double — 4 байта", "long — 32 бита"], [], "Типичные размеры другие; гарантии хранения boolean тонкие."),
  ],
  "wrappers": [
    multi("wrappers", 100, "Что верно про обёртки?", ["У int обёртка Integer", "Нужны в generics/коллекциях", "Unboxing null → NPE", "int всегда лучше заменять на Integer", "Обёртка — примитив", "List<int> классически без обёрток"], [0, 1, 2], "Integer, коллекции, NPE при unboxing."),
    multi("wrappers", 101, "Отметьте неверное.", ["Обёртка у int — Int", "Integer.valueOf", "Автоупаковка существует", "NullPointerException при unboxing null", "Для счётчика for почти всегда нужен Integer", "Примитив без методов"], [0, 4], "Не Int; для for хватает int."),
    multi("wrappers", 102, "Как называется обёртка для int?", ["Int", "int32", "Int32", "integer маленькими", "number", "Kotlin Int как Java-имя"], [], "Верное имя Integer."),
  ],
  "integer-cache": [
    multi("integer-cache", 100, "Где Integer.valueOf кэширует объекты по умолчанию?", ["От -128 до 127", "Не для любого int", "200==200 через valueOf может быть false", "equals сравнивает значение", "Кэш Float такой же обязательный", "== всегда по значению у Integer"], [0, 1, 2, 3], "Кэш -128..127; equals по значению."),
    multi("integer-cache", 101, "Отметьте ложь.", ["Кэш на все int", "valueOf(200)==valueOf(200) гарантированно true", "equals смотрит значение", "Диапазон кэша включает 0", "Float кэшируется так же", "== у объектов — ссылки"], [0, 1, 4], "Кэш ограничен; Float иначе."),
    multi("integer-cache", 102, "Что гарантирует один и тот же объект Integer вне кэша?", ["valueOf(1000) всегда тот же экземпляр", "valueOf(999)==valueOf(999) всегда true", "Кэш до 100000", "Обязательный интерн всех Integer", "new Integer(1)==valueOf(1) всегда", "Автоупаковка 1000 всегда из кэша"], [], "Вне кэша гарантий нет."),
  ],
  "string-pool": [
    multi("string-pool", 100, "Что верно про String Pool?", ["Литералы могут делить объект", "new String(\"x\") — другой объект", "== сравнивает ссылки", "equals — текст", "new всегда берёт только пул", "Пул запрещён"], [0, 1, 2, 3], "Пул литералов; == vs equals."),
    multi("string-pool", 101, "Отметьте неверное.", ["new String(\"java\") == \"java\" всегда true", "Литерал \"java\" может быть из пула", "intern() связан с пулом", "equals сравнивает текст", "String неизменяем", "Пул помогает разделять литералы"], [0], "new даёт другой объект."),
    multi("string-pool", 102, "Чем сравнивают содержимое двух строк?", ["Оператор ==", "Оператор =", "Сравнение хеша вручную без equals", "toString ссылки", "identityHashCode", "System.identityHashCode только"], [], "Текст сравнивает equals."),
  ],
  "string-builders": [
    multi("string-builders", 100, "Что верно?", ["String неизменяем", "В цикле лучше StringBuilder", "StringBuffer синхронизирован", "+= в цикле создаёт новые String", "StringBuffer быстрее StringBuilder всегда в одном потоке", "Можно менять символы внутри String как массив"], [0, 1, 2, 3], "Неизменяемость и билдеры."),
    multi("string-builders", 101, "Отметьте ложь.", ["String мутабелен", "StringBuilder для одного потока обычен", "StringBuffer для синхронизации", "Плюс в цикле безвреден для памяти", "append меняет билдер", "String подходит для редких изменений"], [0, 3], "String не мутабелен; плюс в цикле дорог."),
    multi("string-builders", 102, "Что рекомендуют для склейки строк в горячем цикле?", ["Только + на String в горячем цикле", "Только конкатенация литералов вручную миллион раз", "Только String.replace в петле без билдера", "Только массив char без API", "Только regex", "Только String.intern в цикле"], [], "Рекомендуют StringBuilder."),
  ],
  "main-method": [
    multi("main-method", 100, "Что нужно точке входа?", ["public", "static", "void", "имя main", "String[] args", "Возврат int обязателен"], [0, 1, 2, 3, 4], "Классическая сигнатура."),
    multi("main-method", 101, "Отметьте неверное.", ["main без параметров — обычная точка входа", "args — аргументы командной строки", "Имя класса обязательно Main", "static нужен", "JVM зовёт main", "void"], [0, 2], "Параметр в сигнатуре нужен; имя класса любое."),
    multi("main-method", 102, "Какая сигнатура является точкой входа JVM?", ["public void main(String[] args)", "static void Main(string[] args)", "public static int main(String[] args)", "private static void main()", "public static void main(String args)", "void main()"], [], "Верной сигнатуры в списке нет."),
  ],
  "pass-by-value": [
    multi("pass-by-value", 100, "Как Java передаёт аргументы?", ["Всегда по значению", "Примитив — копия числа", "Ссылка — копия ссылки", "Есть ключевое слово ref", "Объект копируется целиком всегда", "user.name= меняет тот же объект"], [0, 1, 2, 5], "По значению; поля объекта видны снаружи."),
    multi("pass-by-value", 101, "Что будет, если метод сделал user = new User()?", ["Локальная копия ссылки сменилась", "Вызывающий user прежний", "Снаружи тоже всегда новый", "ref обязателен", "Оба объекта сольются", "Компилятор запретит"], [0, 1], "Присваивание ссылки локально."),
    multi("pass-by-value", 102, "Отметьте ложь.", ["Есть ключевое слово ref", "Передача всегда по ссылке на объект без копии ссылки", "Копия ссылки указывает на тот же объект", "Примитив копируется", "user.name= виден снаружи", "Нет out-параметров языка"], [0, 1], "ref нет; копируется ссылка."),
  ],
  "exceptions-what": [
    multi("exceptions-what", 100, "Что такое исключение?", ["Объект о сбое", "Есть тип, сообщение, стек", "Не просто код возврата", "Всегда означает только баг", "Без catch программа может завершиться", "10/0 у int — пример"], [0, 1, 2, 4, 5], "Объект + обработка/завершение."),
    multi("exceptions-what", 101, "Отметьте неверное.", ["Исключение — всегда баг", "Пропавший файл может быть ожидаем", "Стек есть", "catch может обработать", "Это только строка в консоли", "Объект Throwable-иерархии"], [0, 4], "Не всегда баг и не только строка."),
    multi("exceptions-what", 102, "Что из списка описывает исключение?", ["Код возврата 0", "Успешный println", "Нормальный return", "Комментарий //", "Имя переменной", "Пустой main"], [], "Это не исключения."),
  ],
  "exception-hierarchy": [
    multi("exception-hierarchy", 100, "Что верно про иерархию?", ["Кидают Throwable и наследников", "Error и Exception — ветки", "IOException — checked", "RuntimeException — unchecked", "Любой Object можно throw", "OutOfMemoryError обычно ловят как бизнес-кейс"], [0, 1, 2, 3], "Иерархия Throwable."),
    multi("exception-hierarchy", 101, "Отметьте ложь.", ["Любой Object бросают", "NullPointerException checked", "IOException checked", "Error — поломка JVM чаще", "throws обязателен у всех RuntimeException", "Throwable корень"], [0, 1, 4], "Не любой Object; NPE unchecked."),
    multi("exception-hierarchy", 102, "Какие из типов — checked exceptions?", ["NullPointerException", "IllegalArgumentException", "OutOfMemoryError", "StackOverflowError", "Error", "RuntimeException"], [], "Все unchecked/Error."),
  ],
  "throw-throws": [
    multi("throw-throws", 100, "Что верно?", ["throw бросает объект", "throws объявляет checked в сигнатуре", "throws сам не бросает", "throw new IOException() — пример", "throws отменяет finally", "throw только со String"], [0, 1, 2, 3], "throw vs throws."),
    multi("throw-throws", 101, "Отметьте ложь.", ["throws сразу бросает", "throw пишет только сигнатуру", "throws предупреждает вызывающего", "finally отменяется throws", "throw работает с объектом исключения", "Можно throw new RuntimeException()"], [0, 1, 3], "Роли слов разные."),
    multi("throw-throws", 102, "Ничего не делает throws. Пусто? Нет — отметьте верное единственное… Стоп: отметьте все верные.", ["throws в сигнатуре", "throw объект", "finally после try", "catch ловит", "Слово throws компилирует класс в .exe", "throws = return"], [0, 1, 2, 3], "Первые четыре про исключения верны."),
  ],
  "custom-exceptions": [
    multi("custom-exceptions", 100, "Как сделать своё checked?", ["extends Exception", "Не RuntimeException", "Unchecked — extends RuntimeException", "Имя помогает различать домен", "Достаточно throw без класса", "extends Error для бизнеса обычно"], [0, 1, 2, 3], "Exception vs RuntimeException."),
    multi("custom-exceptions", 101, "Отметьте ложь.", ["Своё checked — extends RuntimeException", "Своё unchecked — extends RuntimeException", "Имя типа сообщает смысл", "throw запрещён без своего класса", "extends Exception даёт checked (не Runtime)", "Error — для бизнес-проверок"], [0, 3, 5], "Checked не через RuntimeException."),
    multi("custom-exceptions", 102, "Как объявить своё checked-исключение?", ["extends RuntimeException", "extends Error", "Только слово throw", "implements Exception", "extends Throwable и считать unchecked привычкой без дисциплин", "record без Throwable"], [], "Нужен extends Exception (не Runtime)."),
  ],
  "try-catch": [
    multi("try-catch", 100, "Что верно?", ["try-finally без catch можно", "return из finally опасен/подменяет", "finally после обычного return из try всё же идёт", "System.exit может обойти finally", "catch обязателен всегда", "try без finally и catch незаконен если пустой полностью? нужен хотя бы catch или finally"], [0, 1, 2, 3, 5], "try+finally; finally и return."),
    multi("try-catch", 101, "Отметьте ложь.", ["try-finally без catch запрещён", "finally никогда не связан с return", "System.exit может не дать finally", "catch может отсутствовать при finally", "try { } catch {} finally {} допустим", "После исключения в try finally важен"], [0, 1], "try-finally можно; finally связан с return."),
    multi("try-catch", 102, "Какой блок выполняется почти всегда после try?", ["Только catch без try", "Только throw", "Только throws", "Только main", "Только package", "Только import"], [], "finally в списке нет."),
  ],
  "main-throws": [
    multi("main-throws", 100, "Что верно, если main не поймал исключение?", ["JVM печатает стек", "Процесс может завершиться", "throws у main допустим", "Есть вызывающий выше main в вашем коде обычно", "Другие non-daemon потоки держат процесс", "Daemon держит процесс как обычный"], [0, 1, 2, 4], "JVM и потоки."),
    multi("main-throws", 101, "Отметьте ложь.", ["Исключение из main пропадает без следа", "throws у main запрещён абсолютно", "JVM может напечатать стек", "Non-daemon держат JVM", "Daemon не держат процесс", "main можно объявить с throws"], [0, 1], "Не пропадает и throws можно."),
    multi("main-throws", 102, "Что верно про исключение из main?", ["Исключение из main всегда игнорируется JVM без стека", "throws у main запрещён языком", "Non-daemon потоки не влияют на жизнь процесса", "Daemon удерживает процесс как non-daemon", "main нельзя объявить с throws IOException", "Стек никогда не печатают"], [], "Всё перечисленное неверно."),
  ],
  "try-with-resources": [
    multi("try-with-resources", 100, "Что верно?", ["Ресурс — AutoCloseable", "close() вызовут при выходе", "suppressed при ошибке close", "dispose() обязателен именем", "finalize() заменяет try-with-resources", "Можно try (InputStream in = ...)"], [0, 1, 2, 5], "AutoCloseable и close."),
    multi("try-with-resources", 101, "Отметьте ложь.", ["Нужен обязательно только File", "close вызывается", "suppressed возможны", "IDisposable слово в Java", "try-with-resources без AutoCloseable с обычным Object", "AutoCloseable — ключ"], [0, 3, 4], "Не только File; не IDisposable."),
    multi("try-with-resources", 102, "Какой интерфейс нужен ресурсу try-with-resources?", ["Runnable", "Callable", "Serializable", "Cloneable", "Comparable", "Iterable только"], [], "Нужен AutoCloseable."),
  ],
  "overload-override": [
    multi("overload-override", 100, "Что верно?", ["Перегрузка — то же имя, другие параметры", "Переопределение — та же сигнатура в наследнике", "@Override проверяет совпадение", "virtual писать не нужно для обычных методов", "final запрещает override", "private методы переопределяют свободно"], [0, 1, 2, 3, 4], "overload/override/final."),
    multi("overload-override", 101, "Отметьте ложь.", ["Нужен virtual обязательно", "@Override ловит опечатку", "Перегрузка выбирается на компиляции", "static переопределяется полиморфно как экземплярный", "final метод можно override", "Обычный метод экземпляра виртуальный по умолчанию"], [0, 3, 4], "Без virtual; static/final иначе."),
    multi("overload-override", 102, "Что относится к перегрузке методов?", ["Только GC", "Только JIT", "Только модули", "Только jar без методов", "Только classpath", "Только JDK download"], [], "Не про overload."),
  ],
  "p2-final-abstract-enum": [
    multi("p2-final-abstract-enum", 100, "Что верно?", ["final class нельзя extends", "abstract нельзя new", "enum — фиксированные константы", "final class нельзя new", "abstract запрещает методы с телом всегда", "от enum наследуются классами свободно"], [0, 1, 2], "Три роли."),
    multi("p2-final-abstract-enum", 101, "Отметьте ложь.", ["final запрещает new", "abstract можно new", "enum может иметь методы", "String final", "enum extends разрешён", "abstract только без методов с телом"], [0, 1, 4, 5], "Путаница ролей."),
    multi("p2-final-abstract-enum", 102, "Что из списка относится к enum?", ["Только Heap", "Только Stack", "Только GC roots", "Только JIT", "Только jar манифест", "Только DNS"], [], "Не про enum."),
  ],
  "p2-nested-classes": [
    multi("p2-nested-classes", 100, "Что верно?", ["Inner связан с экземпляром outer", "Static nested без экземпляра outer", "Local внутри метода", "Anonymous без имени", "Inner создают как обычный top-level без outer", "Static nested видит non-static поля outer сам"], [0, 1, 2, 3], "Четыре вида."),
    multi("p2-nested-classes", 101, "Отметьте ложь.", ["Inner не нужен объект outer", "Static nested требует outer.new", "Local виден снаружи метода", "Anonymous возможен", "outer.new Inner() для inner", "Builder часто static nested"], [0, 1, 2], "Типичные ошибки."),
    multi("p2-nested-classes", 102, "Что из списка верно описывает вложенные классы?", ["Inner создают без экземпляра outer как top-level", "Static nested всегда видит non-static поля outer сам", "Local class виден из другого метода того же класса", "Anonymous class обязан иметь отдельный .java файл", "Вложенные типы в Java запрещены языком", "car.new Engine() нужен для static nested"], [], "Все пункты ложны: это типичные путаницы."),
  ],
  "p2-diamond": [
    multi("p2-diamond", 100, "Что верно?", ["У класса один extends", "Несколько implements можно", "Конфликт default требует override", "Interface.super.method()", "Можно extends A, B", "Diamond у классов разрешён"], [0, 1, 2, 3], "Нет множественного наследования классов."),
    multi("p2-diamond", 101, "Отметьте неверные утверждения про extends и implements.", ["extends двух классов", "implements двух интерфейсов нельзя", "default может конфликтовать", "Явный override спасает", "super интерфейса зовут", "Ромб — неоднозначность метода"], [0, 1], "Два extends нельзя; implements можно."),
    multi("p2-diamond", 102, "Что из списка относится к ромбовидному наследованию?", ["Только String Pool", "Только Integer Cache", "Только Metaspace", "Только Eden", "Только Survivor", "Только PermGen обязательно сегодня"], [], "Не про diamond."),
  ],
  "p2-constructors": [
    multi("p2-constructors", 100, "Что верно?", ["Имя = класс", "Нет типа возврата", "this() зовёт другой конструктор первой строкой", "Может быть перегрузка", "Конструктор возвращает int", "Без конструкторов объект создать нельзя даже с дефолтным"], [0, 1, 2, 3], "Основы конструкторов."),
    multi("p2-constructors", 101, "Отметьте неверные утверждения про конструкторы.", ["Есть return type void обязательно писать", "this() в конце метода", "Дефолтный появляется если своих нет", "new зовёт конструктор", "Перегрузки возможны", "Имя совпадает с классом"], [0, 1], "void не пишут; this() первой строкой."),
    multi("p2-constructors", 102, "Что обязательно вместо конструктора при создании объекта?", ["Только static блок вместо конструктора всегда", "Только factory обязателен языком", "Только reflection", "Только JNI", "Только deserialize", "Только clone вместо new всегда"], [], "Не единственные способы, но вопрос — ничего верного в списке."),
  ],
  "p2-access": [
    multi("p2-access", 100, "Уровни доступа — отметьте верные описания.", ["private — только класс", "без модификатора — пакет", "protected — пакет + наследники", "public — везде", "private у top-level класса обычен", "protected у top-level класса обычен"], [0, 1, 2, 3], "Четыре уровня; top-level ограничен."),
    multi("p2-access", 101, "Ложь про top-level класс.", ["Может быть private", "Может быть protected", "Может быть public", "Может быть package-private", "private поле внутри класса можно", "public метод можно"], [0, 1], "Top-level не private/protected."),
    multi("p2-access", 102, "Какие модификаторы доступа есть в Java?", ["Только friend как в C++", "Только internal слово Java", "Только fileprivate", "Только open", "Только sealed access", "Только asm"], [], "Не термины Java access."),
  ],
  "p2-static-class": [
    multi("p2-static-class", 100, "Что верно?", ["Top-level class не static", "Static nested возможен", "Static nested без ссылки на outer", "Top-level class помечают static", "Inner без static держит outer", "Static nested = inner"], [0, 1, 2, 4], "Top-level не static."),
    multi("p2-static-class", 101, "Отметьте неверные утверждения про static class.", ["public static class Top обычен для top-level", "Static nested нужен", "Inner не static", "Static nested к non-static outer полям сам не лезет", "static class на top-level = обычный Java class", "Nested static существует"], [0, 4], "Top-level static нет."),
    multi("p2-static-class", 102, "Какая конструкция объявляет top-level static class?", ["Только enum static class", "Только record static class top-level словом static", "Только interface static class top-level", "Только annotation static top-level class", "Только module static class", "Только package static class"], [], "Нет таких конструкций."),
  ],
  "p2-final-modifier": [
    multi("p2-final-modifier", 100, "Что означает final?", ["У класса — нельзя extends", "У метода — нельзя override", "У переменной — нельзя переприсвоить", "У ссылки объект всегда immutable", "final class нельзя new", "final метод нельзя вызвать"], [0, 1, 2], "Три смысла final."),
    multi("p2-final-modifier", 101, "Отметьте неверные утверждения про final.", ["final ссылка делает поля объекта final", "final class запрещает new", "final метод запрещает вызов", "final переменную нельзя переприсвоить", "final класс нельзя наследовать", "final метод нельзя override"], [0, 1, 2], "Частые путаницы."),
    multi("p2-final-modifier", 102, "Какое ключевое слово запрещает наследование класса?", ["Только volatile", "Только transient", "Только native", "Только strictfp", "Только synchronized как final", "Только default"], [], "Не final."),
  ],
  "p2-interface-abstract": [
    multi("p2-interface-abstract", 100, "Когда что?", ["Abstract — общая сущность/состояние", "Interface — способность", "Много implements", "Один extends класса", "Interface с обычным конструктором состояния как класс", "Abstract new разрешён"], [0, 1, 2, 3], "Abstract vs interface."),
    multi("p2-interface-abstract", 101, "Отметьте неверные утверждения про abstract и interface.", ["Много extends классов", "Interface только один на класс", "Abstract нельзя с полями", "implements много", "Dog extends Animal уместен", "Flyable — интерфейс"], [0, 1, 2], "Ограничения другие."),
    multi("p2-interface-abstract", 102, "Что из списка относится к abstract и interface в Java?", ["Только goto", "Только preprocessor", "Только header .h", "Только DLL import", "Только COM", "Только P/Invoke"], [], "Не про Java."),
  ],
  "p2-object": [
    multi("p2-object", 100, "Что даёт Object?", ["equals", "hashCode", "toString", "getClass", "wait/notify", "Множественное наследование классов"], [0, 1, 2, 3, 4], "Корень иерархии."),
    multi("p2-object", 101, "Отметьте неверные утверждения про Object.", ["Не все классы наследуют Object", "toString есть", "clone связан с Object", "finalize в истории API", "Object запрещает equals", "getClass есть"], [0, 4], "Все наследуют Object."),
    multi("p2-object", 102, "Какие методы объявлены у Object?", ["Только File", "Только Socket", "Только Thread без Object", "Только enum без Object", "Только массив без Object", "Только примитив int как Object"], [], "int не Object; вопрос — ничего из списка не метод Object."),
  ],
  "p2-equals-hashcode": [
    multi("p2-equals-hashcode", 100, "Контракт:", ["Равные по equals — один hashCode", "Переопределяют парой", "По умолчанию equals как ==", "HashMap зависит от контракта", "equals можно без hashCode всегда безопасно для HashMap", "hashCode можно рандомить при каждом вызове у равных"], [0, 1, 2, 3], "Контракт equals/hashCode."),
    multi("p2-equals-hashcode", 101, "Отметьте неверные утверждения про equals и hashCode.", ["Разный hashCode у equal-объектов ок для HashMap", "По умолчанию equals по полям", "Нужна пара методов", "== не то же что equals полей", "HashSet использует hashCode", "Контракт важен"], [0, 1], "По умолчанию ссылки."),
    multi("p2-equals-hashcode", 102, "Что входит в контракт equals и hashCode?", ["Только toString", "Только clone", "Только wait", "Только notify", "Только getClass", "Только finalize"], [], "Не контракт equals/hashCode."),
  ],
  "p2-serialization": [
    multi("p2-serialization", 100, "Что верно?", ["Serializable — маркер", "static обычно не едет", "transient пропускают", "Без маркера — NotSerializableException", "Все поля всегда едут включая static", "JSON обязателен языком"], [0, 1, 2, 3], "Сериализация."),
    multi("p2-serialization", 101, "Отметьте неверные утверждения про сериализацию.", ["Маркер не нужен", "transient едет всегда", "static — поле экземпляра в потоке", "Serializable интерфейс-маркер", "Десериализация читает обратно", "NotSerializableException бывает"], [0, 1, 2], "Маркер нужен; static/transient иначе."),
    multi("p2-serialization", 102, "Что нужно для сериализации объекта?", ["Только synchronized", "Только volatile", "Только native", "Только strictfp", "Только default methods", "Только sealed"], [], "Не про сериализацию."),
  ],
  "p2-copy": [
    multi("p2-copy", 100, "Что верно?", ["Shallow копирует ссылки полей", "Deep копирует граф", "Правка вложенного после shallow видна в оригинале", "Deep независимее", "Shallow = deep всегда", "Копия не нужна никогда"], [0, 1, 2, 3], "Shallow vs deep."),
    multi("p2-copy", 101, "Отметьте неверные утверждения про shallow и deep copy.", ["Shallow копирует весь граф глубоко", "Deep копирует только ссылки верхнего уровня", "MemberwiseClone идея близка shallow", "Deep пишут сами часто", "Вложенные объекты shared при shallow", "Оригинал и deep-копия независимы"], [0, 1], "Перепутаны shallow/deep."),
    multi("p2-copy", 102, "Что отличает shallow copy от deep copy?", ["Только GC", "Только JIT", "Только verifier", "Только bootstrap", "Только module-info", "Только jlink"], [], "Не про copy."),
  ],
  "p2-clone": [
    multi("p2-clone", 100, "Что верно?", ["clone в Object protected", "Нужен Cloneable", "Иначе CloneNotSupportedException", "По умолчанию shallow", "clone public из коробки у Object для всех", "Cloneable даёт метод сам"], [0, 1, 2, 3], "Странности clone."),
    multi("p2-clone", 101, "Отметьте неверные утверждения про clone.", ["Без Cloneable всё ок", "clone всегда deep", "protected в Object", "Исключение без маркера", "Часто делают свой метод копирования", "Маркерный интерфейс"], [0, 1], "Нужен маркер; default shallow."),
    multi("p2-clone", 102, "Что нужно, чтобы clone() у Object сработал?", ["Только equals", "Только hashCode", "Только toString", "Только getClass", "Только wait", "Только notifyAll"], [], "Не про clone."),
  ],
  "classloader": [
    multi("classloader", 100, "Кто грузит классы java.base вроде String?", ["Bootstrap ClassLoader", "getClassLoader() у таких часто null", "Application ClassLoader", "Platform ClassLoader для String", "Родитель спрашивается первым", "Сразу диск без делегирования"], [0, 1, 4], "Bootstrap и parent delegation."),
    multi("classloader", 101, "Что верно про Application ClassLoader?", ["Грузит классы приложения и зависимости", "Его родитель — Platform", "Прыгает сразу на Bootstrap минуя Platform", "ClassLoader.getSystemClassLoader()", "Грузит только java.base", "Не умеет искать пользовательские классы"], [0, 1, 3], "Application → Platform → Bootstrap."),
    multi("classloader", 102, "На Preparation что происходит?", ["Значения по умолчанию у static полей", "Ещё не выполняют static-блоки инициализации", "Сразу number=10 из кода", "Только Verification", "Байткод уже проверяют на Verification отдельно", "Initialization позже"], [0, 1, 4, 5], "Preparation — дефолты; init позже."),
  ],
};

export function withExamExtras(base: Record<string, Question[]>): Record<string, Question[]> {
  const merged: Record<string, Question[]> = { ...base };
  for (const [stageId, extras] of Object.entries(examMultiExtras)) {
    merged[stageId] = [...(merged[stageId] ?? []), ...extras];
  }
  return merged;
}