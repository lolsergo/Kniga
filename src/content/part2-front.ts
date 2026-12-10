import type { Hint } from "@/content/hints";

export const part2Front: Hint[] = [
  {
    id: "p2-final-abstract-enum",
    group: "Java, часть 2",
    title: "final, abstract и enum",
    block: "Java, часть 2 · тема 1",
    tags: ["final", "abstract", "enum"],
    summary: "Компилятор сообщит об ошибке, так как наследование запрещено.",
    sections: [
      {
        id: "s1",
        heading: "Что такое final класс?",
        blocks: [
          { kind: "p", text: "final класс — это класс, от которого нельзя наследоваться. Другими словами, после объявления класса как final создать его наследника невозможно. Например:" },
          { kind: "code", code: "public final class User {\n}" },
          { kind: "p", text: "Попытка наследования приведет к ошибке компиляции:" },
          { kind: "code", code: "public class Admin extends User {\n}" },
          { kind: "p", text: "Компилятор сообщит об ошибке, так как наследование запрещено." },
        ],
      },
      {
        id: "s2",
        heading: "Зачем использовать final ?",
        blocks: [
          { kind: "p", text: "final используют, когда необходимо: запретить изменение поведения класса через наследование; сохранить неизменную реализацию; повысить безопасность API. Классический пример — класс String ." },
          { kind: "code", code: "public final class String" },
          { kind: "p", text: "Благодаря этому никто не сможет изменить поведение строк через наследование." },
        ],
      },
      {
        id: "s3",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "items", items: [
            { title: "final класс нельзя наследовать", text: "Final класс нельзя наследовать" },
            { title: "можно создавать его объекты", text: "Можно создавать его объекты" },
            { title: "можно вызывать его методы", text: "Можно вызывать его методы" },
            { title: "нельзя написать extends", text: "Нельзя написать extends" },
          ] },
        ],
      },
      {
        id: "s4",
        heading: "Что такое abstract класс?",
        blocks: [
          { kind: "p", text: "abstract класс — это класс, который не предназначен для создания объектов напрямую. Его основная задача — служить базовым классом для наследования. Например:" },
          { kind: "code", code: "public abstract class Animal {\n}" },
          { kind: "p", text: "Создать объект такого класса нельзя: Animal animal = new Animal();// Ошибка" },
        ],
      },
      {
        id: "s5",
        heading: "Для чего нужен abstract класс?",
        blocks: [
          { kind: "p", text: "Абстрактный класс позволяет вынести общую логику для нескольких классов. Например:" },
          { kind: "code", code: "public abstract class Animal {\npublic void sleep() {\nSystem.out.println(\"Sleeping...\");\n}\n}" },
          { kind: "p", text: "Теперь все наследники смогут использовать метод sleep() . Абстрактные методы В abstract классе могут находиться абстрактные методы. Это методы без реализации. Например:" },
          { kind: "code", code: "public abstract class Animal {\npublic abstract void makeSound();\n}" },
          { kind: "p", text: "Наследники обязаны реализовать такой метод." },
          { kind: "code", code: "public class Dog extends Animal {\n@Override\npublic void makeSound() {\nSystem.out.println(\"Гав!\");\n}\n}" },
          { kind: "p", text: "Что важно запомнить нельзя создать объект abstract класса; предназначен для наследования; может содержать как обычные, так и абстрактные методы; наследник обязан реализовать все абстрактные методы (если сам не является абстрактным)." },
        ],
      },
      {
        id: "s6",
        heading: "Что такое enum ?",
        blocks: [
          { kind: "p", text: "enum (enumeration) — это специальный тип данных, предназначенный для хранения фиксированного набора констант. Например:" },
          { kind: "code", code: "public enum Day {\nMONDAY,\nTUESDAY,\nWEDNESDAY\n}" },
          { kind: "p", text: "Теперь можно использовать:" },
          { kind: "code", code: "Day day = Day.MONDAY;" },
          { kind: "p", text: "Зачем использовать enum ? Представим, что дни недели хранятся строками." },
          { kind: "code", code: "String day = \"Mondey\";" },
          { kind: "p", text: "Компилятор ошибку не обнаружит, хотя значение написано с опечаткой. Используя enum :" },
          { kind: "code", code: "Day day = Day.MONDAY;" },
          { kind: "p", text: "такую ошибку допустить уже невозможно. Кроме того, enum делает код более читаемым и безопасным." },
        ],
      },
      {
        id: "s7",
        heading: "Может ли enum содержать методы?",
        blocks: [
          { kind: "p", text: "Да. enum в Java — это полноценный класс. Он может содержать: поля; конструкторы; методы. Например:" },
          { kind: "code", code: "public enum Season {\nWINTER,\nSUMMER;\npublic boolean isWarm() {\nreturn this == SUMMER;\n}\n}" },
          {
            kind: "p",
            text: "Что важно запомнить: enum хранит фиксированный набор значений, повышает читаемость и безопасность, может содержать поля, методы и конструкторы; наследоваться от enum нельзя.",
          },
          {
            kind: "table",
            headers: ["", "final", "abstract", "enum"],
            rows: [
              ["Наследование", "Нельзя наследовать", "Предназначен для наследования", "Наследоваться от enum нельзя"],
              ["Объекты", "Можно создавать", "Нельзя создавать", "Используют готовые значения"],
              ["Зачем", "Защищает реализацию класса", "Описывает общий шаблон", "Делает набор констант безопаснее и понятнее"],
            ],
          },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "sealed и abstract", text: "final class ≈ sealed. abstract совпадает. enum в Java — класс с методами." },
        ],
      },
    ],
  },
  {
    id: "p2-nested-classes",
    group: "Java, часть 2",
    title: "Вложенные классы",
    block: "Java, часть 2 · тема 2",
    tags: ["inner", "nested", "anonymous"],
    summary:
      "Класс внутри класса: inner, static nested, local и anonymous — зачем каждый и чем отличаются.",
    sections: [
      {
        id: "s1",
        heading: "Суть",
        blocks: [
          {
            kind: "p",
            text: "Вложенный класс (nested class) объявлен внутри другого класса. Так группируют тесно связанные типы, которые снаружи сами по себе почти не нужны: код становится структурированнее, внутреннюю реализацию проще спрятать, область видимости вспомогательного класса сужается.",
          },
          { kind: "code", code: "public class Car {\n  class Engine {\n  }\n}" },
          {
            kind: "p",
            text: "Здесь Engine — часть Car и отдельно почти не имеет смысла. В Java четыре вида: inner class, static nested class, local class и anonymous class.",
          },
        ],
      },
      {
        id: "s2",
        heading: "Inner Class",
        blocks: [
          {
            kind: "p",
            text: "Обычный вложенный класс без static. Он связан с конкретным экземпляром внешнего класса и видит все его поля и методы, включая private.",
          },
          {
            kind: "code",
            code: "public class Car {\n  private String model = \"BMW\";\n  class Engine {\n    public void printModel() {\n      System.out.println(model);\n    }\n  }\n}",
          },
          {
            kind: "p",
            text: "Поле model приватное, но внутренний класс всё равно к нему обращается. Объект inner нельзя создать без экземпляра outer:",
          },
          { kind: "code", code: "Car car = new Car();\nCar.Engine engine = car.new Engine();" },
          {
            kind: "items",
            items: [
              { title: "Связь", text: "Держит скрытую ссылку на внешний объект." },
              { title: "Доступ", text: "Видит все члены outer, включая private." },
              {
                title: "Когда уместен",
                text: "Когда тип логически часть экземпляра: Car → Engine, House → Room, Tree → Node.",
              },
            ],
          },
        ],
      },
      {
        id: "s3",
        heading: "Static Nested Class",
        blocks: [
          {
            kind: "p",
            text: "Вложенный класс со словом static. Он не привязан к экземпляру outer и к нестатическим полям сам не лезет — только к static-членам.",
          },
          { kind: "code", code: "public class Car {\n  static class Engine {\n  }\n}" },
          { kind: "code", code: "Car.Engine engine = new Car.Engine();" },
          {
            kind: "p",
            text: "Уместен, когда тип принадлежит внешнему логически, но состояние конкретного объекта ему не нужно. Частый пример — User.Builder.",
          },
        ],
      },
      {
        id: "s4",
        heading: "Local Class",
        blocks: [
          {
            kind: "p",
            text: "Класс, объявленный внутри метода. Виден только в этом методе и живёт в рамках его выполнения.",
          },
          {
            kind: "code",
            code: "public void print() {\n  class Printer {\n    public void printMessage() {\n      System.out.println(\"Hello\");\n    }\n  }\n  Printer printer = new Printer();\n  printer.printMessage();\n}",
          },
          {
            kind: "items",
            items: [
              { title: "Область", text: "Доступен только внутри метода, снаружи не виден." },
              {
                title: "Локальные переменные",
                text: "Может читать локальные переменные метода, если они final или effectively final.",
              },
              {
                title: "Практика",
                text: "Встречается редко: чаще берут лямбду или отдельный класс.",
              },
            ],
          },
        ],
      },
      {
        id: "s5",
        heading: "Anonymous Class",
        blocks: [
          {
            kind: "p",
            text: "Класс без имени: создаётся и сразу используется в одном месте, обычно как реализация интерфейса или абстрактного класса.",
          },
          {
            kind: "code",
            code: "Runnable task = new Runnable() {\n  @Override\n  public void run() {\n    System.out.println(\"Running...\");\n  }\n};",
          },
          {
            kind: "items",
            items: [
              { title: "Имя", text: "Отдельного имени у типа нет." },
              { title: "Жизнь", text: "Обычно нужен один раз на месте создания." },
              {
                title: "С Java 8",
                text: "Часто заменяется лямбдой, если достаточно функционального интерфейса.",
              },
            ],
          },
          { kind: "p", text: "Вместо анонимного класса для Runnable можно написать:" },
          { kind: "code", code: "Runnable task = () -> System.out.println(\"Hello\");" },
        ],
      },
      {
        id: "s6",
        heading: "Сравнение и выбор",
        blocks: [
          {
            kind: "table",
            headers: ["Вид", "Доступ к полям внешнего класса", "Нужен объект внешнего класса"],
            rows: [
              ["Inner Class", "Да", "Да"],
              ["Static Nested Class", "Только к статическим", "Нет"],
              ["Local Class", "Да", "Да"],
              ["Anonymous Class", "Да", "Да"],
            ],
          },
          {
            kind: "p",
            text: "Inner — если класс тесно связан с экземпляром. Static nested — если принадлежит типу, но не состоянию. Local — только внутри одного метода. Anonymous — одноразовая реализация интерфейса или абстрактного класса.",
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
            title: "Вложенные типы",
            text: "Вложенный класс в C# ближе к static nested: отдельной «скрытой ссылки на outer» как у Java inner нет по умолчанию.",
          },
        ],
      },
    ],
  },
  {
    id: "p2-diamond",
    group: "Java, часть 2",
    title: "Ромбовидное наследование",
    block: "Java, часть 2 · тема 3",
    tags: ["diamond", "extends", "default"],
    summary:
      "Почему нельзя extends двух классов и как Java разруливает конфликт default-методов в интерфейсах.",
    sections: [
      {
        id: "s1",
        heading: "Что такое ромбовидное наследование?",
        blocks: [
          {
            kind: "p",
            text: "Diamond Problem возникает в языках, где класс может наследоваться сразу от нескольких классов. Классическая схема:",
          },
          {
            kind: "code",
            code: "        Animal\n       /      \\\n     Dog      Wolf\n       \\      /\n        Hybrid",
            caption: "Hybrid наследует Dog и Wolf, а те оба — Animal.",
          },
          {
            kind: "p",
            text: "Hybrid тянет одного предка Animal сразу по двум путям — отсюда и «ромб».",
          },
        ],
      },
      {
        id: "s2",
        heading: "В чём проблема?",
        blocks: [
          { kind: "p", text: "Пусть Animal объявляет метод:" },
          {
            kind: "code",
            code: "public class Animal {\n  public void makeSound() {\n    System.out.println(\"Animal\");\n  }\n}",
          },
          { kind: "p", text: "Dog и Wolf оба его переопределяют:" },
          {
            kind: "code",
            code: "public class Dog extends Animal {\n  @Override\n  public void makeSound() {\n    System.out.println(\"Dog\");\n  }\n}",
          },
          {
            kind: "code",
            code: "public class Wolf extends Animal {\n  @Override\n  public void makeSound() {\n    System.out.println(\"Wolf\");\n  }\n}",
          },
          { kind: "p", text: "Если бы Hybrid мог наследоваться сразу от обоих:" },
          { kind: "code", code: "public class Hybrid extends Dog, Wolf {\n}" },
          { kind: "p", text: "Тогда вызов непонятен:" },
          {
            kind: "code",
            code: "Hybrid hybrid = new Hybrid();\nhybrid.makeSound(); // Dog или Wolf?",
          },
          {
            kind: "p",
            text: "Компилятор не знает, какую реализацию взять. Эта неоднозначность и есть Diamond Problem.",
          },
        ],
      },
      {
        id: "s3",
        heading: "Почему в Java нет этой проблемы?",
        blocks: [
          { kind: "p", text: "Java запрещает множественное наследование классов. Такой код не скомпилируется:" },
          { kind: "code", code: "public class Hybrid extends Dog, Wolf {\n}" },
          { kind: "p", text: "Класс может extends только одного родителя:" },
          { kind: "code", code: "public class Dog extends Animal {\n}" },
          {
            kind: "p",
            text: "Поэтому JVM всегда знает, какую реализацию метода вызывать по цепочке классов.",
          },
        ],
      },
      {
        id: "s4",
        heading: "Несколько интерфейсов — можно",
        blocks: [
          { kind: "p", text: "Один класс может реализовать несколько интерфейсов:" },
          { kind: "code", code: "public class Bird implements Flyable, Swimmable {\n}" },
          {
            kind: "p",
            text: "До Java 8 это не создавало ромба: в интерфейсах были только абстрактные методы, реализацию писал сам класс.",
          },
        ],
      },
      {
        id: "s5",
        heading: "Что изменилось в Java 8?",
        blocks: [
          {
            kind: "p",
            text: "С Java 8 интерфейсы могут содержать default-методы. Тогда снова появляется выбор реализации:",
          },
          {
            kind: "code",
            code: "interface Dog {\n  default void sound() {\n    System.out.println(\"Dog\");\n  }\n}\n\ninterface Wolf {\n  default void sound() {\n    System.out.println(\"Wolf\");\n  }\n}",
          },
          { kind: "code", code: "public class Hybrid implements Dog, Wolf {\n}" },
          { kind: "p", text: "Какой sound() взять — у Dog или у Wolf?" },
        ],
      },
      {
        id: "s6",
        heading: "Как Java решает конфликт",
        blocks: [
          {
            kind: "p",
            text: "Нужно самому переопределить метод и снять неоднозначность:",
          },
          {
            kind: "code",
            code: "public class Hybrid implements Dog, Wolf {\n  @Override\n  public void sound() {\n    System.out.println(\"Hybrid\");\n  }\n}",
          },
          {
            kind: "p",
            text: "Можно явно вызвать реализацию конкретного интерфейса:",
          },
          {
            kind: "code",
            code: "public class Hybrid implements Dog, Wolf {\n  @Override\n  public void sound() {\n    Dog.super.sound();\n  }\n}",
          },
          { kind: "p", text: "Так же доступен Wolf.super.sound()." },
        ],
      },
      {
        id: "s7",
        heading: "Что важно запомнить",
        blocks: [
          {
            kind: "items",
            items: [
              {
                title: "Классы",
                text: "Множественное наследование классов запрещено — ромба по extends нет.",
              },
              {
                title: "Интерфейсы",
                text: "Несколько implements разрешено.",
              },
              {
                title: "default",
                text: "Одинаковые default-методы нужно переопределить самому; при желании — Interface.super.method().",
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
            title: "Один родитель",
            text: "Как и в C#: один класс-родитель, много интерфейсов.",
          },
        ],
      },
    ],
  },
  {
    id: "p2-constructors",
    group: "Java, часть 2",
    title: "Конструкторы",
    block: "Java, часть 2 · тема 4",
    tags: ["constructor", "this", "new"],
    summary: "Во время выполнения оператора new JVM выделяет память под объект; инициализирует поля значениями по умолчанию; вызывает конструктор; возвращает ссылку на…",
    sections: [
      {
        id: "s1",
        heading: "Что такое конструктор?",
        blocks: [
          { kind: "p", text: "Конструктор — это специальный член класса, который автоматически вызывается при создании нового объекта. Его основная задача — инициализировать объект, то есть подготовить его к работе, присвоив начальные значения полям или выполнив необходимую настройку. Например:" },
          { kind: "code", code: "public class User {\nprivate String name;\npublic User(String name) {\nthis.name=name;\n}\n}" },
          { kind: "p", text: "Создание объекта:" },
          { kind: "code", code: "User user = new User(\"Alex\");" },
          { kind: "p", text: "Во время выполнения оператора new JVM выделяет память под объект; инициализирует поля значениями по умолчанию; вызывает конструктор; возвращает ссылку на созданный объект." },
        ],
      },
      {
        id: "s2",
        heading: "Зачем нужны конструкторы?",
        blocks: [
          { kind: "p", text: "Главная задача конструктора — гарантировать, что объект будет создан в корректном состоянии. Например, если пользователь обязательно должен иметь имя, мы можем потребовать его при создании объекта:" },
          { kind: "code", code: "public class User {\nprivate String name;\npublic User(String name) {\nthis.name=name;\n}\n}" },
          { kind: "p", text: "Теперь невозможно создать пользователя без имени:" },
          { kind: "code", code: "User user = new User(\"Alex\");" },
          { kind: "p", text: "Основные особенности конструктора Конструктор имеет несколько особенностей: имя конструктора всегда совпадает с именем класса; не имеет возвращаемого типа (даже void ); автоматически вызывается при создании объекта; может принимать параметры; может быть перегружен." },
        ],
      },
      {
        id: "s3",
        heading: "Какие бывают конструкторы?",
        blocks: [
          { kind: "p", text: "В Java чаще всего выделяют три вида конструкторов. Конструктор по умолчанию (Default Constructor) Если разработчик не объявил ни одного конструктора, компилятор автоматически создаст конструктор без параметров. Например:" },
          { kind: "code", code: "public class User {\n}" },
          { kind: "p", text: "Компилятор автоматически добавит:" },
          { kind: "code", code: "public User() {\n}" },
          { kind: "p", text: "Важно понимать: Как только вы объявите хотя бы один собственный конструктор, конструктор по умолчанию создаваться больше не будет. Конструктор без параметров (No-Args Constructor) Это конструктор, который разработчик создает самостоятельно. Например:" },
          { kind: "code", code: "public class User {\npublic User() {\nSystem.out.println(\"Объект создан\");\n}\n}" },
          { kind: "p", text: "Он отличается от конструктора по умолчанию тем, что содержит пользовательскую логику. Такие конструкторы часто требуются различным фреймворкам, например Spring, Hibernate или Jackson. Параметризованный конструктор Позволяет сразу передать объекту необходимые данные. Например:" },
          { kind: "code", code: "public class User {\nprivate String name;\npublic User(String name) {\nthis.name=name;\n}\n}" },
          { kind: "p", text: "Теперь объект сразу создается в корректном состоянии." },
        ],
      },
      {
        id: "s4",
        heading: "Можно ли создать несколько конструкторов?",
        blocks: [
          { kind: "p", text: "Да. Конструкторы можно перегружать. Например:" },
          { kind: "code", code: "public class User {\npublic User() {\n}\npublic User(String name) {\n}\npublic User(String name,int age) {\n}\n}" },
          { kind: "p", text: "Компилятор выберет нужный конструктор по количеству и типу аргументов. Вызов одного конструктора из другого Иногда несколько конструкторов выполняют похожую работу. Чтобы не дублировать код, используется ключевое слово this() . Например:" },
          { kind: "code", code: "public class User {\nprivate String name;\nprivate int age;\npublicUser() {\nthis(\"Unknown\",0);\n}\npublicUser(Stringname,intage) {\nthis.name=name;\nthis.age=age;\n}\n}" },
          { kind: "p", text: "Важно: Вызов this() должен быть первой строкой конструктора. Вызов конструктора родительского класса При наследовании используется ключевое слово super() . Например:" },
          { kind: "code", code: "class Animal {\npublic Animal(String name) {\n}\n}\nclass Dog extends Animal {\npublic Dog() {\nsuper(\"Dog\");\n}\n}" },
          { kind: "p", text: "Если явно не вызвать super() , компилятор автоматически добавит вызов конструктора родительского класса без параметров (если он существует)." },
        ],
      },
      {
        id: "s5",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "Конструктор автоматически вызывается при создании объекта. Его задача — инициализировать объект. Конструктор не является методом. Имя конструктора совпадает с именем класса. Конструкторы можно перегружать. Для вызова другого конструктора используется this() . Для вызова конструктора родителя используется super() ." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "Конструкторы", text: "Перегрузки и цепочка конструкторов знакомы." },
        ],
      },
    ],
  },
  {
    id: "p2-access",
    group: "Java, часть 2",
    title: "Модификаторы доступа",
    block: "Java, часть 2 · тема 5",
    tags: ["private", "protected", "public"],
    summary: "Модификаторы доступа (Access Modifiers) — это ключевые слова, которые определяют, откуда можно обращаться к классу, полю, методу или конструктору. Их…",
    sections: [
      {
        id: "s1",
        heading: "Что такое модификаторы доступа?",
        blocks: [
          { kind: "p", text: "Модификаторы доступа (Access Modifiers) — это ключевые слова, которые определяют, откуда можно обращаться к классу, полю, методу или конструктору. Их основная задача — инкапсуляция. То есть возможность скрыть внутреннюю реализацию класса и предоставить только необходимый интерфейс для работы с ним. Например: некоторые поля должны быть доступны только внутри класса; некоторые методы — только наследникам; некоторые классы — только внутри своего пакета. Для этого и существуют модификаторы доступа." },
        ],
      },
      {
        id: "s2",
        heading: "Какие модификаторы доступа существуют?",
        blocks: [
          { kind: "p", text: "В Java четыре уровня доступа:" },
          {
            kind: "table",
            headers: ["Модификатор", "Внутри класса", "Внутри пакета", "Наследники из другого пакета", "Из любого места"],
            rows: [
              ["private", "да", "нет", "нет", "нет"],
              ["package-private", "да", "да", "нет", "нет"],
              ["protected", "да", "да", "да", "нет"],
              ["public", "да", "да", "да", "да"],
            ],
          },
          { kind: "p", text: "private — самый строгий модификатор: член класса доступен только внутри самого класса. Например:" },
          { kind: "code", code: "public class User {\nprivate String password;\n}" },
          { kind: "p", text: "Получить доступ к password напрямую из другого класса нельзя. Чаще всего private используется для полей класса. Package-private (доступ по умолчанию) Если модификатор не указан, используется доступ только внутри текущего пакета. Например:" },
          { kind: "code", code: "class User {\n}" },
          { kind: "p", text: "или" },
          { kind: "code", code: "void print() {\n}" },
          { kind: "p", text: "Такой класс или метод доступны только другим классам этого же пакета. Именно поэтому этот уровень называют package-private. protected protected предоставляет доступ: внутри текущего класса; всем классам текущего пакета; наследникам, даже если они находятся в другом пакете. Например:" },
          { kind: "code", code: "public class Animal {\nprotected void sleep() {\n}\n}" },
          { kind: "p", text: "Теперь класс-наследник сможет вызвать этот метод даже из другого пакета. public Самый открытый модификатор. Доступ возможен из любого места программы. Например:" },
          { kind: "code", code: "public class UserService {\n}" },
          { kind: "p", text: "Любой другой класс может создать объект этого класса или вызвать его публичные методы." },
        ],
      },
      {
        id: "s3",
        heading: "Какие модификаторы можно использовать для классов?",
        blocks: [
          { kind: "p", text: "Вот здесь многие ошибаются на собеседованиях. Для верхнеуровневых (top-level) классов разрешены только два варианта:" },
          { kind: "code", code: "public ;" },
          { kind: "p", text: "package-private (без модификатора). Например:" },
          { kind: "code", code: "public class User {\n}" },
          { kind: "p", text: "или" },
          { kind: "code", code: "class User {\n}" },
          { kind: "p", text: "Нельзя написать:" },
          { kind: "code", code: "private class User {\n}" },
          { kind: "p", text: "или" },
          { kind: "code", code: "protected class User {\n}" },
          { kind: "p", text: "Компилятор выдаст ошибку. Почему? Потому что верхнеуровневый класс не может быть \"виден только наследникам\" или \"только самому себе\". Эти модификаторы имеют смысл только для членов класса и вложенных классов." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "internal", text: "internal ближе к package-private." },
        ],
      },
    ],
  },
  {
    id: "p2-static-class",
    group: "Java, часть 2",
    title: "Статические классы",
    block: "Java, часть 2 · тема 6",
    tags: ["static", "nested"],
    summary: "Создавать объект User не требуется. Для сравнения, обычный внутренний класс ( Inner Class ) создается только через экземпляр внешнего класса:",
    sections: [
      {
        id: "s1",
        heading: "Могут ли классы быть static ?",
        blocks: [
          { kind: "p", text: "Ответ зависит от того, о каком классе идет речь. Верхнеуровневый (Top-Level) класс Верхнеуровневый класс не может быть объявлен как static . Например:" },
          { kind: "code", code: "public static class User {\n}" },
          { kind: "p", text: "Такой код не скомпилируется. Почему? Потому что ключевое слово static означает принадлежность члену класса, а верхнеуровневый класс сам по себе уже не является членом другого класса. Вложенный класс А вот вложенный класс может быть объявлен как static . Например:" },
          { kind: "code", code: "public class User {\nstatic class Address {\n}\n}" },
          { kind: "p", text: "Такой класс называется Static Nested Class." },
        ],
      },
      {
        id: "s2",
        heading: "Чем статический вложенный класс отличается от обычного?",
        blocks: [
          { kind: "p", text: "Главное отличие заключается в том, что Static Nested Class не связан с экземпляром внешнего класса. Например:" },
          { kind: "code", code: "public class User {\nstatic class Address {\n}\n}" },
          { kind: "p", text: "Создать объект можно так:" },
          { kind: "code", code: "User.Address address = new User.Address();" },
          { kind: "p", text: "Создавать объект User не требуется. Для сравнения, обычный внутренний класс ( Inner Class ) создается только через экземпляр внешнего класса:" },
          { kind: "code", code: "User user = new User();\nUser.Address address = user.new Address();" },
          { kind: "p", text: "Когда используют static вложенные классы? Обычно они применяются, когда: класс логически принадлежит внешнему; ему не нужен доступ к нестатическим полям внешнего класса. Самый известный пример — паттерн Builder." },
          { kind: "code", code: "public class User {\npublic static class Builder {\n}\n}" },
          { kind: "p", text: "Что важно запомнить Верхнеуровневые классы не могут быть static . Статическими могут быть только вложенные классы. Static Nested Class не связан с объектом внешнего класса. Создается без экземпляра внешнего класса." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "static class", text: "Top-level class в Java не static; static бывает у nested." },
        ],
      },
    ],
  },
  {
    id: "p2-final-modifier",
    group: "Java, часть 2",
    title: "Модификатор final",
    block: "Java, часть 2 · тема 7",
    tags: ["final"],
    summary: "// age = 30; // Ошибка Если это объект Очень популярный вопрос.",
    sections: [
      {
        id: "s1",
        heading: "Что означает final ?",
        blocks: [
          { kind: "p", text: "Ключевое слово final используется для того, чтобы запретить изменение. В зависимости от того, к чему применяется final , его значение меняется. Он может применяться к: переменным; методам; классам; параметрам методов; локальным переменным. Final-переменная Если переменная объявлена как final , то после первой инициализации изменить ссылку или значение больше нельзя. Например:" },
          { kind: "code", code: "final int age = 25;" },
          { kind: "p", text: "// age = 30; // Ошибка Если это объект Очень популярный вопрос." },
          { kind: "code", code: "final List<String>list = new ArrayList<>();\nlist.add(\"Java\");\nlist.add(\"Spring\");" },
          { kind: "p", text: "Такой код работает. Почему? Потому что final запрещает изменить ссылку, а не состояние объекта. Нельзя написать:" },
          { kind: "code", code: "list=new ArrayList<>();" },
          { kind: "p", text: "Final-метод Метод, объявленный как final , нельзя переопределить. Например:" },
          { kind: "code", code: "public class Animal {\npublic final void sleep() {\n}\n}" },
          { kind: "p", text: "Наследник уже не сможет написать:" },
          { kind: "code", code: "@Override\npublic void sleep() {\n}" },
          { kind: "p", text: "Компилятор выдаст ошибку. Final-класс final класс нельзя наследовать. Например:" },
          { kind: "code", code: "public final class User {\n}" },
          { kind: "p", text: "Попытка написать:" },
          { kind: "code", code: "class Admin extends User {\n}" },
          { kind: "p", text: "приведет к ошибке компиляции. Классический пример — String . Final-параметры метода Параметр метода также может быть объявлен как final ." },
          { kind: "code", code: "public void print(final String name) {\n}" },
          { kind: "p", text: "Внутри метода изменить переменную name уже нельзя. Final-локальные переменные Локальные переменные тоже могут быть final . Например:" },
          { kind: "code", code: "final int count = 10;" },
          { kind: "p", text: "После присвоения изменить значение нельзя. Именно такие (или effectively final) переменные могут использоваться в лямбда-выражениях и локальных классах." },
        ],
      },
      {
        id: "s2",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "В зависимости от применения final означает: Применяется к Что запрещает Переменной Повторное присваивание Методу Переопределение Классу Наследование Параметру метода Изменение внутри метода Локальной переменной Повторное присваивание" },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "sealed / readonly", text: "sealed и readonly близки по смыслу." },
        ],
      },
    ],
  },
];
