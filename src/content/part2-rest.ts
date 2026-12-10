import type { Hint } from "@/content/hints";

export const part2Rest: Hint[] = [
  {
    id: "p2-interface-abstract",
    group: "Java, часть 2",
    title: "Интерфейс и abstract",
    block: "Java, часть 2 · тема 8",
    tags: ["interface", "abstract"],
    summary: "Абстрактный класс — это базовый класс, который описывает общую основу для наследников. Он подходит, когда у нескольких классов есть: общее состояние; общие…",
    sections: [
      {
        id: "s1",
        heading: "Суть",
        blocks: [
          { kind: "p", text: "Абстрактный класс — это базовый класс, который описывает общую основу для наследников. Он подходит, когда у нескольких классов есть: общее состояние; общие поля; общие методы; частично готовая реализация. Пример:" },
          { kind: "code", code: "public abstract class Animal {\nprotected String name;\npublic Animal(String name) {\nthis.name = name;\n}\npublic void sleep() {\nSystem.out.println(name+\" sleeping\");\n}\npublic abstract void makeSound();\n}" },
          { kind: "p", text: "Интерфейс Интерфейс — это контракт, который говорит, что класс должен уметь делать. Он описывает поведение, но не привязывает класс к конкретной иерархии наследования. Пример:" },
          { kind: "code", code: "publicinterfaceFlyable {\nvoidfly();\n}\npublicclassBirdimplementsFlyable {\n@Override\npublicvoidfly() {\nSystem.out.println(\"Bird flies\");\n}\n}" },
          { kind: "p", text: "Основные отличия Абстрактный класс Интерфейс Описывает “что это такое” Описывает “что умеет делать” Используется через extends Используется через implements Абстрактный класс Интерфейс Класс может наследоваться только от одного абстрактного класса Класс может реализовать много интерфейсов Может хранить состояние объекта Обычно не используется для хранения состояния Может иметь конструктор Не имеет обычных конструкторов" },
        ],
      },
      {
        id: "s2",
        heading: "Когда использовать абстрактный класс?",
        blocks: [
          { kind: "p", text: "Используйте абстрактный класс, если классы действительно относятся к одной иерархии. Например: Animal ├── Dog └── Cat Dog и Cat — это животные, у них может быть общее состояние: имя, возраст, вес." },
        ],
      },
      {
        id: "s3",
        heading: "Когда использовать интерфейс?",
        blocks: [
          { kind: "p", text: "Используйте интерфейс, если хотите описать способность или контракт. Например: Flyable ├── Bird ├── Airplane └── Drone Bird , Airplane и Drone не являются одним типом сущности, но все они умеют летать." },
        ],
      },
      {
        id: "s4",
        heading: "Может ли интерфейс наследоваться от другого интерфейса?",
        blocks: [
          { kind: "p", text: "Да." },
          { kind: "code", code: "public interface Movable {\nvoid move();\n}\npublic interface Flyable extends Movable {\nvoid fly();\n}" },
          { kind: "p", text: "Может ли интерфейс наследоваться от нескольких интерфейсов? Да." },
          { kind: "code", code: "public interface Amphibious extends Swimmable,Walkable {\n}" },
          { kind: "p", text: "Интерфейсы поддерживают множественное наследование." },
        ],
      },
      {
        id: "s5",
        heading: "Может ли класс наследоваться от нескольких классов?",
        blocks: [
          { kind: "p", text: "Нет. В Java класс может наследоваться только от одного класса:" },
          { kind: "code", code: "public class Dog extends Animal {\n}" },
          { kind: "p", text: "Так нельзя:" },
          { kind: "code", code: "public class Dog extends Animal, Pet {\n}" },
          { kind: "p", text: "Но класс может реализовать несколько интерфейсов:" },
          { kind: "code", code: "public class Duck implements Flyable,Swimmable {\n}" },
          { kind: "p", text: "Что важно запомнить Абстрактный класс — когда нужно описать общую базу и частичную реализацию. Интерфейс — когда нужно описать контракт или способность. Класс может наследоваться только от одного класса, но реализовывать несколько интерфейсов." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "Та же развилка", text: "Сущность — abstract, способность — interface." },
        ],
      },
    ],
  },
  {
    id: "p2-object",
    group: "Java, часть 2",
    title: "Класс Object",
    block: "Java, часть 2 · тема 9",
    tags: ["Object"],
    summary: "Именно поэтому любой объект в Java наследует методы класса Object .",
    sections: [
      {
        id: "s1",
        heading: "Что такое класс Object ?",
        blocks: [
          { kind: "p", text: "Object — это корневой класс всей иерархии классов в Java. Любой класс, который вы создаете, неявно наследуется от Object , даже если вы явно этого не указали. Например:" },
          { kind: "code", code: "public class User {\n}" },
          { kind: "p", text: "Компилятор воспринимает этот код как:" },
          { kind: "code", code: "public class User extends Object {\n}" },
          { kind: "p", text: "Именно поэтому любой объект в Java наследует методы класса Object ." },
        ],
      },
      {
        id: "s2",
        heading: "Зачем нужен класс Object ?",
        blocks: [
          { kind: "p", text: "Он определяет общее поведение, которое должно быть доступно любому объекту. Например: сравнение объектов; получение хеш-кода; преобразование объекта в строку; получение информации о классе; клонирование объекта; синхронизация потоков. Все это реализовано именно в Object ." },
        ],
      },
      {
        id: "s3",
        heading: "Какие методы содержит класс Object ?",
        blocks: [
          {
            kind: "table",
            headers: ["Метод", "Назначение"],
            rows: [
              ["equals()", "Сравнение объектов"],
              ["hashCode()", "Возвращает хеш-код объекта"],
              ["toString()", "Строковое представление объекта"],
              ["getClass()", "Объект Class с информацией о типе"],
              ["clone()", "Создаёт копию объекта"],
              ["wait()", "Переводит поток в ожидание"],
              ["wait(long timeout)", "Ожидание с ограничением по времени"],
              ["wait(long timeout, int nanos)", "Ожидание с точностью до наносекунд"],
              ["notify()", "Пробуждает один ожидающий поток"],
              ["notifyAll()", "Пробуждает все ожидающие потоки"],
              ["finalize()", "Устарел: вызывался перед удалением объекта GC"],
            ],
          },
          { kind: "p", text: "Кратко о каждом методе." },
          { kind: "code", code: "equals()" },
          { kind: "p", text: "Используется для сравнения объектов. По умолчанию сравнивает ссылки, но чаще всего переопределяется для сравнения содержимого объектов." },
          { kind: "code", code: "hashCode()" },
          { kind: "p", text: "Возвращает целочисленный хеш-код объекта. Используется в коллекциях, основанных на хешировании, например: HashMap ; HashSet . Если переопределяется equals() , необходимо переопределить и hashCode() ." },
          { kind: "code", code: "toString()" },
          { kind: "p", text: "Возвращает строковое представление объекта. По умолчанию имеет вид: User@4e25154f Обычно переопределяется для более удобного вывода информации." },
          { kind: "code", code: "getClass()" },
          { kind: "p", text: "Возвращает объект типа Class , содержащий информацию о текущем классе. Используется механизмом рефлексии. Пример:" },
          { kind: "code", code: "User user = new User();\nSystem.out.println(user.getClass().getName());" },
          { kind: "code", code: "clone()" },
          { kind: "p", text: "Позволяет создать копию объекта. Для использования класс должен реализовывать интерфейс Cloneable . На практике используется редко, поскольку имеет ряд недостатков. Вместо него чаще применяют конструкторы копирования или фабричные методы." },
          { kind: "code", code: "wait(), notify(), notifyAll()" },
          { kind: "p", text: "Используются для взаимодействия потоков. Позволяют одному потоку ожидать события, а другому — уведомить его о том, что событие произошло. Эти методы работают только внутри блока synchronized . Сегодня чаще используются более современные инструменты из пакета java.util.concurrent ." },
          { kind: "code", code: "finalize()" },
          { kind: "p", text: "Ранее вызывался сборщиком мусора перед удалением объекта. Начиная с Java 9 помечен как deprecated, а в современных версиях Java практически не используется. Причина — отсутствие гарантии, что метод вообще будет вызван." },
        ],
      },
      {
        id: "s4",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "Object — корневой класс всей иерархии Java. Любой класс неявно наследуется от Object . Все объекты имеют базовый набор методов, определенных в Object . Наиболее часто в практике используются:" },
          { kind: "code", code: "equals() ;\nhashCode() ;\ntoString() ;" },
          { kind: "p", text: "getClass() . Методы wait() , notify() и notifyAll() относятся к многопоточности. clone() применяется редко. finalize() устарел и не рекомендуется к использованию." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "System.Object", text: "Корень иерархии; Equals/GetHashCode/ToString." },
        ],
      },
    ],
  },
  {
    id: "p2-equals-hashcode",
    group: "Java, часть 2",
    title: "equals и hashCode",
    block: "Java, часть 2 · тема 10",
    tags: ["equals", "hashCode"],
    summary: "Методы equals() и hashCode() определены в классе Object и используются для сравнения объектов и работы коллекций, основанных на хешировании ( HashMap ,…",
    sections: [
      {
        id: "s1",
        heading: "Что такое equals() и hashCode() ?",
        blocks: [
          { kind: "p", text: "Методы equals() и hashCode() определены в классе Object и используются для сравнения объектов и работы коллекций, основанных на хешировании ( HashMap , HashSet , Hashtable и др.). Эти методы тесно связаны между собой, поэтому обычно их переопределяют вместе." },
        ],
      },
      {
        id: "s2",
        heading: "Как реализованы equals() и hashCode() в классе Object ?",
        blocks: [
          { kind: "p", text: "Реализация equals() По умолчанию метод equals() сравнивает ссылки на объекты. Фактически его реализация эквивалентна следующему коду:" },
          { kind: "code", code: "public boolean equals(Object obj) {\nreturn this == obj;\n}" },
          { kind: "p", text: "То есть два объекта считаются равными только в том случае, если они находятся по одному адресу в памяти. Например:" },
          { kind: "code", code: "User user1 = new User(\"Alex\");\nUser user2 = new User(\"Alex\");\nSystem.out.println(user1.equals(user2));" },
          { kind: "p", text: "Результат: false Несмотря на одинаковые данные, это два разных объекта. Реализация hashCode() По умолчанию hashCode() возвращает целое число, связанное с идентичностью объекта. Это не адрес объекта в памяти, как часто ошибочно говорят, а значение, вычисляемое JVM. Для разных объектов оно обычно различается, даже если их содержимое одинаково. Например:" },
          { kind: "code", code: "User user1 = new User(\"Alex\");\nUser user2 = new User(\"Alex\");\nSystem.out.println(user1.hashCode());\nSystem.out.println(user2.hashCode());" },
          { kind: "p", text: "С высокой вероятностью будут выведены разные числа." },
        ],
      },
      {
        id: "s3",
        heading: "Зачем нужен equals() ?",
        blocks: [
          { kind: "p", text: "Представим класс:" },
          { kind: "code", code: "public class User {\nprivate String name;\npublic User(String name) {\nthis.name = name;\n}\n}" },
          { kind: "p", text: "Создадим два объекта:" },
          { kind: "code", code: "User user1 = new User(\"Alex\");\nUser user2 = new User(\"Alex\");" },
          { kind: "p", text: "Теперь сравним:" },
          { kind: "code", code: "System.out.println(user1==user2);\nSystem.out.println(user1.equals(user2));" },
          { kind: "p", text: "Получим: false false Почему? Потому что по умолчанию equals() работает точно так же, как == ." },
        ],
      },
      {
        id: "s4",
        heading: "Чем equals() отличается от == ?",
        blocks: [
          { kind: "p", text: "Оператор == сравнивает ссылки. Метод equals() предназначен для сравнения логического состояния объектов. После переопределения:" },
          { kind: "code", code: "@Override\npublic boolean equals(Object o) {\nif (this == o)return true;\nif (o == null||getClass()!=o.getClass())return false;\nUser user = (User)o;\nreturn Objects.equals(name,user.name);\n}" },
          { kind: "p", text: "Теперь:" },
          { kind: "code", code: "Useruser1=new User(\"Alex\");\nUseruser2=new User(\"Alex\");\nSystem.out.println(user1.equals(user2));" },
          { kind: "p", text: "Результат: true Хотя объекты разные, их состояние одинаковое. Правила переопределения equals() (контракт) Метод equals() должен соблюдать пять правил. Рефлексивность Объект всегда равен самому себе. x.equals(x) == true Симметричность Если" },
          { kind: "code", code: "x.equals(y)" },
          { kind: "p", text: "равно true , то" },
          { kind: "code", code: "y.equals(x)" },
          { kind: "p", text: "тоже должно вернуть true . Транзитивность Если" },
          { kind: "code", code: "x.equals(y)" },
          { kind: "p", text: "и" },
          { kind: "code", code: "y.equals(z)" },
          { kind: "p", text: "равны true , то" },
          { kind: "code", code: "x.equals(z)" },
          { kind: "p", text: "также должно вернуть true . Непротиворечивость (Consistency) Если состояние объектов не изменилось, результат equals() должен оставаться одинаковым. Сравнение с null Любой объект должен возвращать: x.equals(null)==false" },
        ],
      },
      {
        id: "s5",
        heading: "Зачем нужен hashCode() ?",
        blocks: [
          { kind: "p", text: "hashCode() используется коллекциями для быстрого поиска объектов. Например: HashMap ; HashSet ; LinkedHashMap ; Hashtable . Именно по хеш-коду определяется корзина (bucket), в которую попадет объект. Лишь затем, если в корзине несколько объектов, вызывается equals() . Упрощенно процесс выглядит так: Добавление объекта │ ▼ Вычисляется hashCode() │ ▼ Выбирается корзина (bucket) │ ▼ Если есть совпадения — вызывается equals() Поэтому hashCode() отвечает за быстрый поиск, а equals() — за окончательное сравнение объектов. Контракт между equals() и hashCode() Это один из самых популярных вопросов на собеседованиях. Контракт состоит из трех правил. Правило 1 Если два объекта равны по equals() , то они обязательно должны иметь одинаковый hashCode() . a.equals(b) == true ↓ Обязательно" },
          { kind: "code", code: "a.hashCode() == b.hashCode()" },
          { kind: "p", text: "Правило 2 Если hashCode() одинаковый, это не означает, что объекты равны. Например: hashCode = 123 могут иметь разные объекты. Это называется коллизией. Именно поэтому после проверки хеш-кода коллекции вызывают equals() . Правило 3 Если переопределяется equals() , необходимо обязательно переопределить и hashCode() . Иначе коллекции будут работать некорректно." },
        ],
      },
      {
        id: "s6",
        heading: "Как правильно переопределять hashCode() ?",
        blocks: [
          { kind: "p", text: "На практике чаще всего используют:" },
          { kind: "code", code: "@Override\npublic int hashCode() {\nreturn Objects.hash(name);\n}" },
          { kind: "p", text: "или для нескольких полей:" },
          { kind: "code", code: "@Override\npublic int hashCode() {\nreturn Objects.hash(name,age);\n}" },
          { kind: "p", text: "Что будет, если переопределить только equals() ? Очень популярный вопрос. Представим:" },
          { kind: "code", code: "Set<User>users=new HashSet<>();\nusers.add(new User(\"Alex\"));\nSystem.out.println(users.contains(new User(\"Alex\")));" },
          { kind: "p", text: "Если equals() переопределен, а hashCode() — нет, результат может быть: false Почему? Потому что объекты попадут в разные корзины ( bucket ), и equals() даже не будет вызван." },
        ],
      },
      {
        id: "s7",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "По умолчанию equals() сравнивает ссылки. Оператор == всегда сравнивает ссылки (для объектов). equals() предназначен для логического сравнения объектов. hashCode() используется для быстрого поиска объектов в хеш-коллекциях. Если переопределяется equals() , обязательно нужно переопределить и hashCode() . Одинаковый hashCode() не гарантирует равенство объектов." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "Контракт", text: "Равные объекты — один хеш." },
        ],
      },
    ],
  },
  {
    id: "p2-serialization",
    group: "Java, часть 2",
    title: "Сериализация",
    block: "Java, часть 2 · тема 11",
    tags: ["Serializable", "transient"],
    summary: "Но что делать, если нужно: сохранить объект в файл; отправить его по сети; передать другому приложению;",
    sections: [
      {
        id: "s1",
        heading: "Зачем нужна сериализация?",
        blocks: [
          { kind: "p", text: "Во время работы программы все объекты существуют в оперативной памяти (Heap). Например:" },
          { kind: "code", code: "User user = new User(\"Alex\",25);" },
          { kind: "p", text: "Но что делать, если нужно: сохранить объект в файл; отправить его по сети; передать другому приложению;" },
        ],
      },
      {
        id: "s2",
        heading: "сохранить состояние объекта между запусками программы?",
        blocks: [
          { kind: "p", text: "Напрямую записать объект в файл нельзя. Сначала его необходимо преобразовать в последовательность байтов. Именно для этого существует сериализация." },
        ],
      },
      {
        id: "s3",
        heading: "Что такое сериализация?",
        blocks: [
          { kind: "p", text: "Сериализация (Serialization) — это процесс преобразования объекта в последовательность байтов (byte stream) для его последующего хранения или передачи. Сериализованный объект можно: сохранить в файл; отправить по сети; записать в кэш; передать между JVM." },
        ],
      },
      {
        id: "s4",
        heading: "Что такое десериализация?",
        blocks: [
          { kind: "p", text: "Десериализация (Deserialization) — это обратный процесс. Последовательность байтов снова преобразуется в объект Java. Схематично процесс выглядит так: Object │ ▼ Serialization │ ▼ Byte Stream │ ▼ Deserialization │ ▼ Object" },
        ],
      },
      {
        id: "s5",
        heading: "Как сделать класс сериализуемым?",
        blocks: [
          { kind: "p", text: "Для этого класс должен реализовать маркерный интерфейс Serializable . Например:" },
          { kind: "code", code: "public class User implements Serializable {\nprivate String name;\nprivate int age;\n}" },
          { kind: "p", text: "Что такое маркерный интерфейс? Маркерный интерфейс — это интерфейс без методов. Например:" },
          { kind: "code", code: "public interface Serializable {\n}" },
          { kind: "p", text: "Он не содержит никакой логики. Его задача — сообщить JVM, что объект данного класса разрешено сериализовать." },
        ],
      },
      {
        id: "s6",
        heading: "Что произойдет, если класс не реализует Serializable ?",
        blocks: [
          { kind: "p", text: "Попытка сериализовать такой объект завершится исключением: java.io.NotSerializableException" },
        ],
      },
      {
        id: "s7",
        heading: "Где применяется сериализация?",
        blocks: [
          { kind: "p", text: "Сериализация используется во многих технологиях. Например: сохранение объектов в файл; передача объектов по сети;" },
          { kind: "code", code: "RMI Remote Method Invocation);\nкэширование объектов;\nнекоторые механизмы распределенных систем;" },
          { kind: "p", text: "хранение состояния HTTPсессий (например, в сервлет-контейнерах). Примечание: В современных приложениях для обмена данными между сервисами чаще используют форматы JSON, XML или Protocol Buffers, а не стандартную Java Serialization." },
        ],
      },
      {
        id: "s8",
        heading: "Что такое serialVersionUID ?",
        blocks: [
          { kind: "p", text: "Каждый сериализуемый класс может содержать специальное поле:" },
          { kind: "code", code: "private static final long serialVersionUID = 1L;" },
          { kind: "p", text: "Это уникальный идентификатор версии класса. Во время десериализации JVM сравнивает serialVersionUID объекта и класса. Если они не совпадают, десериализация завершится ошибкой: InvalidClassException Поэтому рекомендуется явно объявлять serialVersionUID в сериализуемых классах." },
        ],
      },
      {
        id: "s9",
        heading: "Что делает ключевое слово transient ?",
        blocks: [
          { kind: "p", text: "Иногда некоторые поля не нужно сериализовывать. Например: пароль; токен; временные данные; кэш. Для этого используется ключевое слово transient . Например:" },
          { kind: "code", code: "public class User implements Serializable {\nprivate String login;\nprivate transient String password;\n}" },
          { kind: "p", text: "Поле password не будет сохранено. После десериализации оно получит значение по умолчанию ( null для ссылочных типов, 0 для числовых примитивов, false для boolean )." },
        ],
      },
      {
        id: "s10",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "Сериализация — преобразование объекта в последовательность байтов. Десериализация — восстановление объекта из последовательности байтов. Для сериализации класс должен реализовать интерфейс Serializable . Serializable — это маркерный интерфейс. Поля, помеченные transient , не сериализуются. Для контроля совместимости версий рекомендуется использовать serialVersionUID ." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "Сериализация", text: "Маркер и выбор полей; API другое." },
        ],
      },
    ],
  },
  {
    id: "p2-copy",
    group: "Java, часть 2",
    title: "Shallow и Deep Copy",
    block: "Java, часть 2 · тема 12",
    tags: ["shallow", "deep"],
    summary: "После поверхностного копирования получим: User1 ├── name = \"Alex\" └── address ───────┐ │ ▼",
    sections: [
      {
        id: "s1",
        heading: "Что такое клонирование?",
        blocks: [
          { kind: "p", text: "Клонирование — это процесс создания копии существующего объекта. В Java существует два основных способа копирования объекта: поверхностное копирование (Shallow Copy); глубокое копирование (Deep Copy). Главное различие между ними заключается в том, копируются ли вложенные объекты. Поверхностное клонирование (Shallow Copy) При поверхностном копировании создается новый объект, но поля-ссылки продолжают указывать на те же самые вложенные объекты, что и у оригинала. Например:" },
          { kind: "code", code: "class Address {\nString city;\n}\nclass User {\nString name;\nAddress address;\n}" },
          { kind: "p", text: "После поверхностного копирования получим: User1 ├── name = \"Alex\" └── address ───────┐ │ ▼" },
          { kind: "code", code: "Address(\"Moscow\")" },
          { kind: "p", text: "▲ │ User2 ├── name = \"Alex\" └── address ───────┘ Оба объекта используют один и тот же объект Address ." },
        ],
      },
      {
        id: "s2",
        heading: "Что произойдет при изменении?",
        blocks: [
          { kind: "p", text: "Если изменить:" },
          { kind: "code", code: "user2.address.city=\"London\";" },
          { kind: "p", text: "то изменение увидит и первый объект. Потому что ссылка одна и та же. Глубокое клонирование (Deep Copy) При глубоком копировании создается полностью независимая копия объекта. Копируются не только примитивные поля, но и все вложенные объекты. Схема выглядит так: User1 ├── name = \"Alex\" └── address │ ▼" },
          { kind: "code", code: "Address(\"Moscow\")" },
          { kind: "p", text: "User2 ├── name = \"Alex\" └── address │ ▼" },
          { kind: "code", code: "Address(\"Moscow\")" },
          { kind: "p", text: "Теперь каждый объект имеет собственный экземпляр Address ." },
        ],
      },
      {
        id: "s3",
        heading: "Что произойдет при изменении?",
        blocks: [
          { kind: "p", text: "Если изменить:" },
          { kind: "code", code: "user2.address.city=\"London\";" },
          { kind: "p", text: "то первый объект останется без изменений." },
        ],
      },
      {
        id: "s4",
        heading: "Какой тип копирования выполняет clone() ?",
        blocks: [
          { kind: "p", text: "По умолчанию метод clone() выполняет поверхностное копирование (Shallow Copy). Это означает: примитивные поля копируются; ссылки копируются как есть. Если требуется глубокое копирование, разработчик должен реализовать его самостоятельно." },
        ],
      },
      {
        id: "s5",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "items", items: [
            { title: "Shallow Copy создается новый", text: "Shallow Copy создается новый объект" },
            { title: "ссылки на вложенные объекты", text: "Ссылки на вложенные объекты копируются" },
            { title: "вложенные объекты остаются общими.", text: "Вложенные объекты остаются общими. Deep Copy создается новый объект" },
            { title: "создаются новые экземпляры всех", text: "Создаются новые экземпляры всех вложенных объектов" },
            { title: "объекты полностью независимы друг", text: "Объекты полностью независимы друг от друга" },
          ] },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "MemberwiseClone", text: "MemberwiseClone — поверхностная копия." },
        ],
      },
    ],
  },
  {
    id: "p2-clone",
    group: "Java, часть 2",
    title: "Метод clone",
    block: "Java, часть 2 · тема 13",
    tags: ["clone", "Cloneable"],
    summary: "Интерфейс Cloneable — это маркерный интерфейс. Он не содержит ни одного метода.",
    sections: [
      {
        id: "s1",
        heading: "Что такое Cloneable ?",
        blocks: [
          { kind: "p", text: "Интерфейс Cloneable — это маркерный интерфейс. Он не содержит ни одного метода." },
          { kind: "code", code: "public interface Cloneable {\n}" },
          { kind: "p", text: "Его задача — сообщить JVM, что объект разрешено клонировать." },
        ],
      },
      {
        id: "s2",
        heading: "Тогда почему clone() находится в Object ?",
        blocks: [
          { kind: "p", text: "Потому что реализация клонирования требует низкоуровневого доступа к памяти объекта. Метод clone() создает новый объект и копирует внутреннее состояние текущего объекта. Эта операция тесно связана с работой JVM и должна быть доступна любому объекту, ведь все классы наследуются от Object . Именно поэтому метод объявлен в Object , а не в интерфейсе." },
        ],
      },
      {
        id: "s3",
        heading: "Тогда зачем нужен Cloneable ?",
        blocks: [
          { kind: "p", text: "Метод clone() в Object объявлен как protected . Это означает, что вызвать его извне нельзя. Кроме того, реализация Object.clone() проверяет, реализует ли объект интерфейс Cloneable . Если нет, будет выброшено исключение: CloneNotSupportedException Таким образом: Object предоставляет механизм клонирования; Cloneable разрешает использовать этот механизм." },
        ],
      },
      {
        id: "s4",
        heading: "Что важно запомнить",
        blocks: [
          { kind: "p", text: "clone() реализован в классе Object . Cloneable не содержит методов и является маркерным интерфейсом. Если объект не реализует Cloneable , вызов clone() завершится исключением CloneNotSupportedException . По умолчанию clone() выполняет поверхностное копирование." },
        ],
      },
      {
        id: "csharp",
        heading: "Рядом с C#",
        blocks: [
          { kind: "note", tone: "csharp", title: "ICloneable", text: "Часто пишут явный метод копирования." },
        ],
      },
    ],
  },
];
