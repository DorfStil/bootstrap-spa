import path from "node:path";

const styleModuleImportAliasRule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Требует использовать `s` как единственное допустимое имя дефолтного импорта для CSS Modules",
      recommended: false,
    },
    schema: [],
    messages: {
      invalidAlias:
        "CSS Modules нужно импортировать с дефолтным идентификатором `s`.",
      missingDefault: "CSS Modules должны иметь дефолтный импорт с именем `s`.",
    },
  },
  create(context) {
    const styleModuleRegex = /\.module\.(css|scss|sass|less)$/i;
    return {
      ImportDeclaration(node) {
        const importPath = node.source.value;
        if (
          typeof importPath !== "string" ||
          !styleModuleRegex.test(importPath)
        ) {
          return;
        }

        const defaultSpecifier = node.specifiers.find(
          (specifier) => specifier.type === "ImportDefaultSpecifier",
        );

        if (!defaultSpecifier) {
          context.report({ node, messageId: "missingDefault" });
          return;
        }

        if (defaultSpecifier.local.name !== "s") {
          context.report({ node: defaultSpecifier, messageId: "invalidAlias" });
        }
      },
    };
  },
};

const kebabCaseSegmentRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ignoredDirs = new Set([
  "node_modules",
  ".next",
  ".git",
  ".husky",
  ".vscode",
  ".idea",
  "dist",
  "build",
  "coverage",
]);

const kebabCasePathsRule = {
  meta: {
    type: "problem",
    docs: {
      description: "Имена файлов и директорий должны быть в kebab-case",
      recommended: false,
    },
    schema: [],
    messages: {
      invalidDir: 'Имя директории "{{name}}" должно быть в kebab-case.',
      invalidFile:
        'Имя файла "{{name}}" должно быть в kebab-case (до расширения).',
    },
  },
  create(context) {
    return {
      Program(node) {
        const filename = context.getFilename();
        if (!filename || filename === "<input>" || filename.startsWith("<")) {
          return;
        }

        const relativePath = path.relative(process.cwd(), filename);
        const segments = relativePath.split(path.sep);

        if (segments.includes("app")) {
          return;
        }

        for (let i = 0; i < segments.length; i += 1) {
          const segment = segments[i];
          if (!segment || segment === ".") {
            continue;
          }
          if (ignoredDirs.has(segment)) {
            return;
          }

          const isFile = i === segments.length - 1;
          if (isFile) {
            const { base, name } = path.parse(segment);
            const invalidPart = name
              .split(".")
              .find((part) => !kebabCaseSegmentRegex.test(part));
            if (invalidPart) {
              context.report({
                node,
                messageId: "invalidFile",
                data: { name: base },
              });
            }
            return;
          }

          if (!kebabCaseSegmentRegex.test(segment)) {
            context.report({
              node,
              messageId: "invalidDir",
              data: { name: segment },
            });
            return;
          }
        }
      },
    };
  },
};

const localPlugin = {
  rules: {
    "style-import-alias": styleModuleImportAliasRule,
    "kebab-case-paths": kebabCasePathsRule,
  },
};

export default localPlugin;
