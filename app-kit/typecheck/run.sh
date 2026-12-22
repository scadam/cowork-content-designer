#!/bin/sh
# Type-checks the kit on its own, without installing anything.
# NODE_MODULES must contain typescript and @types/react; any React + TypeScript app's
# node_modules will do. Generated services and the Power Apps SDK come from ./stubs.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
modules=$(cd "${NODE_MODULES:-/opt/appbuilder/templates/v1/node_modules}" && pwd)
config="$here/tsconfig.run.json"
trap 'rm -f "$config"' EXIT
cat > "$config" <<JSON
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "paths": {
      "react": ["$modules/@types/react/index.d.ts"],
      "react/*": ["$modules/@types/react/*"],
      "@microsoft/power-apps/app": ["./stubs/power-apps-app.d.ts"],
      "@microsoft/power-apps/data": ["./stubs/power-apps-data.d.ts"]
    }
  }
}
JSON
tsc="$modules/typescript/bin/tsc"
echo "1/2 Power Apps code app template settings (strict, ES2022 + DOM.Iterable, noUncheckedIndexedAccess)"
node "$tsc" -p "$config"
echo "2/2 Copilot Managed Runtime template settings (ES2023 + DOM only, strict off)"
node "$tsc" -p "$config" --lib ES2023,DOM --strict false --noUncheckedIndexedAccess false
echo "Type check passed."
