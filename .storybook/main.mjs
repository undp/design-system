// This file has been automatically migrated to valid ESM format by Storybook.
import { defineMain } from "@storybook/react-webpack5/node";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { createRequire } from "node:module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);
const path = require("path");

export default defineMain({
  staticDirs: ["../stories/assets"],
  stories: ["../stories/**/*.stories.@(js|jsx|ts|tsx)", "../stories/**/*.mdx"],

  addons: [
    "@storybook/addon-links",
    // '@storybook/addon-docs/blocks',
    "@storybook/addon-a11y",
    // '@chromatic-com/storybook',
    "@storybook/react-webpack5",
    "@storybook/addon-webpack5-compiler-babel",
    "@storybook/addon-docs",
    "storybook-addon-story-html",
  ],

  webpackFinal: async (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      icons: path.resolve(__dirname, "../stories/assets/icons"),
    };

    // Keep Storybook output readable by filtering Sass deprecation warnings.
    config.ignoreWarnings = [
      ...(config.ignoreWarnings || []),
      (warning) => {
        const message =
          warning && warning.message
            ? String(warning.message).toLowerCase()
            : "";
        return (
          message.includes("sass-loader") && message.includes("deprecation")
        );
      },
    ];

    config.module.rules.push({
      test: /\.scss$/,
      use: [
        "style-loader",
        "css-loader",
        {
          loader: "sass-loader",
          options: {
            implementation: "sass-embedded",
            sourceMap: false,
            sassOptions: {
              quietDeps: true,
              silenceDeprecations: ["import", "global-builtin"],
            },
          },
        },
      ],
      include: path.resolve(__dirname, "../"),
    });

    const patchBabelRule = (rule) => {
      if (!rule) {
        return;
      }

      if (Array.isArray(rule.oneOf)) {
        rule.oneOf.forEach(patchBabelRule);
      }

      const ruleUses = rule.use
        ? Array.isArray(rule.use)
          ? rule.use
          : [rule.use]
        : [];
      ruleUses.forEach((useEntry) => {
        if (!useEntry) {
          return;
        }

        if (typeof useEntry === "string") {
          return;
        }

        if (useEntry.loader && useEntry.loader.includes("babel-loader")) {
          useEntry.options = {
            ...(useEntry.options || {}),
            babelrc: false,
            configFile: false,
            presets: [
              "@babel/preset-env",
              ["@babel/preset-react", { runtime: "automatic" }],
              "@babel/preset-typescript",
            ],
          };
        }
      });
    };

    (config.module.rules || []).forEach(patchBabelRule);

    return config;
  },

  framework: "@storybook/react-webpack5",

  core: {
    builder: {
      name: "@storybook/builder-webpack5",
      options: {
        fsCache: true,
        lazyCompilation: false,
      },
    },
  },

  docs: {},

  typescript: {
    reactDocgen: false,
  },

  features: {
    actions: false,
  },

  tags: {
    // 👇 Define a custom tag named "deprecated"
    deprecated: {
      defaultFilterSelection: "exclude", // Or 'include'
    },
    hidden: {
      defaultFilterSelection: "exclude", // Or 'include'
    },
  },
  storySorts: [
    {
      method: "alphabetical",
      order: [
        "Getting started",
        [
          "Intro",
          "How to use our design system?",
          "Browser support",
          "Internationalization",
        ],
        "Foundation",
        "Components",
        "Patterns",
        "Utilities",
        "Templates",
      ],
      includeNames: true,
    },
  ],
});
