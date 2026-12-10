export type LoaderId = "bootstrap" | "platform" | "application";

export type TraceStep = {
  loader: LoaderId;
  phase: "up" | "down";
  outcome: "delegate" | "miss" | "hit";
};

export type ClassTrace = {
  input: string;
  fqn: string;
  owner: LoaderId;
  reason: string;
  uncertain: boolean;
  steps: TraceStep[];
};

export type TraceResult =
  | { ok: true; trace: ClassTrace }
  | { ok: false; error: string };

export const LOADER_LABEL: Record<LoaderId, { name: string; hint: string }> = {
  bootstrap: {
    name: "Bootstrap ClassLoader",
    hint: "java.base, нативный код",
  },
  platform: {
    name: "Platform ClassLoader",
    hint: "JDK вне java.base",
  },
  application: {
    name: "Application ClassLoader",
    hint: "приложение и classpath",
  },
};

const SIMPLE_NAMES: Record<string, string> = {
  object: "java.lang.Object",
  string: "java.lang.String",
  system: "java.lang.System",
  integer: "java.lang.Integer",
  arraylist: "java.util.ArrayList",
  hashmap: "java.util.HashMap",
};

const PLATFORM_EXCEPTIONS: { prefix: string; reason: string }[] = [
  {
    prefix: "java.net.http",
    reason: "модуль java.net.http, не java.base",
  },
  {
    prefix: "java.util.logging",
    reason: "модуль java.logging, не java.base",
  },
  {
    prefix: "java.util.prefs",
    reason: "модуль java.prefs, не java.base",
  },
];

const PLATFORM_PACKAGES: { prefix: string; reason: string }[] = [
  { prefix: "java.sql", reason: "модуль java.sql, не java.base" },
  { prefix: "javax.sql", reason: "модуль java.sql, не java.base" },
  { prefix: "java.xml", reason: "модуль java.xml, не java.base" },
  { prefix: "javax.xml", reason: "модуль java.xml, не java.base" },
  { prefix: "org.w3c", reason: "модуль java.xml, не java.base" },
  { prefix: "org.xml.sax", reason: "модуль java.xml, не java.base" },
  { prefix: "java.desktop", reason: "модуль java.desktop, не java.base" },
  { prefix: "java.awt", reason: "модуль java.desktop, не java.base" },
  { prefix: "javax.swing", reason: "модуль java.desktop, не java.base" },
  { prefix: "javax.imageio", reason: "модуль java.desktop, не java.base" },
  { prefix: "javax.print", reason: "модуль java.desktop, не java.base" },
  { prefix: "javax.sound", reason: "модуль java.desktop, не java.base" },
  { prefix: "java.beans", reason: "модуль java.desktop, не java.base" },
  { prefix: "javax.naming", reason: "модуль java.naming, не java.base" },
  { prefix: "java.naming", reason: "модуль java.naming, не java.base" },
  { prefix: "java.rmi", reason: "модуль java.rmi, не java.base" },
  { prefix: "javax.rmi", reason: "модуль java.rmi, не java.base" },
  { prefix: "java.management", reason: "модуль java.management, не java.base" },
  { prefix: "javax.management", reason: "модуль java.management, не java.base" },
  { prefix: "java.scripting", reason: "модуль java.scripting, не java.base" },
  { prefix: "javax.script", reason: "модуль java.scripting, не java.base" },
];

const BOOTSTRAP_PACKAGES = [
  "java.io",
  "java.lang",
  "java.math",
  "java.net",
  "java.nio",
  "java.security",
  "java.text",
  "java.time",
  "java.util",
  "javax.crypto",
  "javax.net",
  "javax.security",
];

const NAME_PATTERN = /^[A-Za-z_][\w$]*(\.[A-Za-z_][\w$]*)*$/;

function inPackage(fqn: string, pkg: string) {
  return fqn === pkg || fqn.startsWith(`${pkg}.`);
}

function classify(fqn: string): {
  owner: LoaderId;
  reason: string;
  uncertain: boolean;
} {
  for (const item of PLATFORM_EXCEPTIONS) {
    if (inPackage(fqn, item.prefix)) {
      return { owner: "platform", reason: item.reason, uncertain: false };
    }
  }

  for (const item of PLATFORM_PACKAGES) {
    if (inPackage(fqn, item.prefix)) {
      return { owner: "platform", reason: item.reason, uncertain: false };
    }
  }

  for (const pkg of BOOTSTRAP_PACKAGES) {
    if (inPackage(fqn, pkg)) {
      return { owner: "bootstrap", reason: "модуль java.base", uncertain: false };
    }
  }

  if (
    fqn.startsWith("java.") ||
    fqn.startsWith("javax.") ||
    fqn.startsWith("jdk.")
  ) {
    return {
      owner: "platform",
      reason:
        "имя из JDK, но не из java.base. В этой модели его забирает Platform",
      uncertain: true,
    };
  }

  return {
    owner: "application",
    reason: "класс приложения или библиотека из classpath",
    uncertain: false,
  };
}

function stepsFor(owner: LoaderId): TraceStep[] {
  const steps: TraceStep[] = [
    { loader: "application", phase: "up", outcome: "delegate" },
    { loader: "platform", phase: "up", outcome: "delegate" },
    {
      loader: "bootstrap",
      phase: "down",
      outcome: owner === "bootstrap" ? "hit" : "miss",
    },
  ];

  if (owner !== "bootstrap") {
    steps.push({
      loader: "platform",
      phase: "down",
      outcome: owner === "platform" ? "hit" : "miss",
    });
  }

  if (owner === "application") {
    steps.push({ loader: "application", phase: "down", outcome: "hit" });
  }

  return steps;
}

export function traceClass(raw: string): TraceResult {
  const input = raw.trim().replace(/\.class$/, "");

  if (!input) {
    return { ok: false, error: "" };
  }

  if (input.length > 200 || !NAME_PATTERN.test(input)) {
    return {
      ok: false,
      error:
        "Нужно имя класса: String, java.sql.Connection или com.company.User.",
    };
  }

  const simple = SIMPLE_NAMES[input.toLowerCase()];
  const fqn = input.includes(".") ? input : (simple ?? input);
  const { owner, reason, uncertain } = classify(fqn);

  return {
    ok: true,
    trace: {
      input,
      fqn,
      owner,
      reason,
      uncertain,
      steps: stepsFor(owner),
    },
  };
}
