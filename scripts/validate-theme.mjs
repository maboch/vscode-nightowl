#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));

const HEX = /^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/;
const errors = [];

for (const theme of pkg.contributes?.themes ?? []) {
  const file = resolve(root, theme.path);
  const data = JSON.parse(readFileSync(file, "utf8"));

  if (!data.name) errors.push(`${theme.path}: missing name`);
  if (data.type !== "dark" && data.type !== "light") errors.push(`${theme.path}: invalid type`);

  const checkColor = (where, value) => {
    if (typeof value !== "string" || !HEX.test(value)) errors.push(`${where}: invalid color ${JSON.stringify(value)}`);
  };

  for (const [key, value] of Object.entries(data.colors ?? {})) checkColor(`${theme.path} colors.${key}`, value);

  for (let i = 0; i < (data.tokenColors ?? []).length; i++) {
    const rule = data.tokenColors[i];
    for (const key of ["foreground", "background"]) {
      if (rule.settings?.[key] !== undefined) checkColor(`${theme.path} tokenColors[${i}].${key}`, rule.settings[key]);
    }
  }

  const checkSemantic = (value, where) => {
    if (typeof value === "string") return checkColor(where, value);
    if (value && typeof value === "object") {
      if (value.foreground !== undefined) checkColor(`${where}.foreground`, value.foreground);
      if (value.background !== undefined) checkColor(`${where}.background`, value.background);
    }
  };
  for (const [key, value] of Object.entries(data.semanticTokenColors ?? {})) checkSemantic(value, `${theme.path} semanticTokenColors.${key}`);

  const colorCount = Object.keys(data.colors ?? {}).length;
  const tokenCount = (data.tokenColors ?? []).length;
  console.log(`${theme.label ?? theme.path}: ${colorCount} workbench colors, ${tokenCount} token rules, ${Object.keys(data.semanticTokenColors ?? {}).length} semantic tokens`);
}

if (errors.length) {
  console.error(`\n${errors.length} validation error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log("Theme validation passed.");
