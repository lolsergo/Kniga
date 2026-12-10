import assert from "node:assert/strict";
import { test } from "node:test";
import { checkTask, stripJavaComments, taskAssignments } from "./task-checks.ts";

function passed(taskId: string, code: string) {
  const checks = checkTask(taskId, code);
  assert.ok(checks);
  const missed = checks.filter((item) => !item.ok).map((item) => item.label);
  assert.deepEqual(missed, []);
}

test("у каждой задачи есть формулировка для блока проверки", () => {
  const ids = [
    "task-structure",
    "task-variables",
    "task-array",
    "task-if",
    "task-method",
    "task-cat",
    "task-interface",
    "task-divide",
    "task-collections",
  ];
  for (const id of ids) {
    assert.ok(taskAssignments[id]?.trim());
    assert.ok(checkTask(id, ""));
  }
});

test("комментарий не засчитывается за решение", () => {
  const code = stripJavaComments(`
    // System.out.println(age);
    /* String name = "Анна"; */
    int age = 1;
  `);
  assert.equal(code.includes("println"), false);
  assert.equal(code.includes("Анна"), false);
});

test("структура, переменные, массив и условие принимаются", () => {
  passed(
    "task-structure",
    `public class Main {
      public static void main(String[] args) {
        System.out.println("Hello");
      }
    }`,
  );
  passed(
    "task-variables",
    `int age = 25;
     String name = "Анна";
     System.out.println(age);
     System.out.println(name);`,
  );
  passed(
    "task-array",
    `int[] numbers = {1, 2, 3};
     for (int number : numbers) {
       System.out.println(number);
     }`,
  );
  passed(
    "task-if",
    `if (age > 18) {
       System.out.println("допуск");
     } else {
       System.out.println("недопуск");
     }`,
  );
});

test("массив без списка чисел и дробное деление не проходят", () => {
  const array = checkTask("task-array", "int[] numbers = new int[3]; System.out.println(numbers);");
  assert.equal(array?.find((item) => item.id === "array")?.ok, false);

  const divide = checkTask(
    "task-divide",
    `try {
       double x = 10.0 / 0.0;
     } catch (ArithmeticException e) {
       System.out.println("нет");
     }`,
  );
  assert.equal(divide?.find((item) => item.id === "div")?.ok, false);
});

test("метод, кот, интерфейс, деление и коллекции принимаются", () => {
  passed(
    "task-method",
    `public class Main {
       static int sum(int a, int b) { return a + b; }
       public static void main(String[] args) {
         System.out.println(sum(2, 3));
       }
     }`,
  );
  passed(
    "task-cat",
    `class Cat {
       String name = "Мурка";
       int age = 8;
       void makeSound() { System.out.println("Meow"); }
     }
     class Main {
       public static void main(String[] args) {
         Cat cat = new Cat();
         System.out.println(cat.name);
         System.out.println(cat.age);
         cat.makeSound();
       }
     }`,
  );
  passed(
    "task-interface",
    `interface Run { void run(); }
     class Cat implements Run {
       public void run() { System.out.println("могу бегать!"); }
     }
     class Main {
       public static void main(String[] args) {
         Cat cat = new Cat();
         cat.run();
       }
     }`,
  );
  passed(
    "task-divide",
    `try {
       int result = 10 / 0;
       System.out.println(result);
     } catch (ArithmeticException e) {
       System.out.println("Деление на ноль");
     }`,
  );
  passed(
    "task-collections",
    `List<String> names = new ArrayList<>();
     names.add("Анна");
     Map<String, Integer> ages = new HashMap<>();
     ages.put("Мурка", 8);
     Set<Integer> ids = new HashSet<>();
     ids.add(1);`,
  );
});

test("run без public не считается реализацией", () => {
  const checks = checkTask(
    "task-interface",
    `interface Run { void run(); }
     class Cat implements Run {
       void run() { System.out.println("могу бегать!"); }
     }`,
  );
  assert.equal(checks?.find((item) => item.id === "public")?.ok, false);
});
