import assert from "node:assert/strict";
import fs from "node:fs";

const requiredRoutes = [
  "app/api/mobile/auth/login/route.ts",
  "app/api/mobile/auth/refresh/route.ts",
  "app/api/mobile/auth/logout/route.ts",
  "app/api/mobile/auth/me/route.ts",
  "app/api/dashboard/rider/notifications/route.ts",
  "app/api/dashboard/tasks/[taskId]/route.ts",
  "app/api/dashboard/tasks/[taskId]/collection/route.ts",
  "app/api/admin/cities/route.ts",
  "app/api/dashboard/areas/route.ts",
  "app/api/dashboard/branch-finances/costs/route.ts",
  "app/api/dashboard/inquiry/routes/route.ts",
  "app/api/dashboard/inquiry/routes/options/route.ts",
];

for (const route of requiredRoutes) {
  assert.ok(fs.existsSync(route), `Missing API route: ${route}`);
}

const routeFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) walk(path);
    else if (entry.name === "route.ts") routeFiles.push(path);
  }
}
walk("app/api");
assert.equal(routeFiles.length, 32, `Expected 32 API route files, found ${routeFiles.length}`);
console.log(`PASS ${routeFiles.length} web and mobile API route files are present.`);
