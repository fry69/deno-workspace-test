This is a Deno workspace test that uses `manypkg` to manage multiple packages in a monorepo style setup.

You will need to have my modified `manypkg` version installed and linked to run the tests, specifically this branch:

https://github.com/fry69/manypkg/tree/feat/deno-support-versions

(I omitted the versions update from the PR branch for brevity, but it is needed for testing, to make sure the modified versions are used)

Note: You will need to install dependencies in a specific order, see `deno.jsonc` for details.

Sample interaction:

```shell
$ deno task check
```
```
Task check node ./node_modules/@manypkg/cli/dist/manypkg-cli.js check
☔️ error @fry69/deno-workspace-test's dpendencies are unsorted, this can cause large diffs when packages are added, resulting in dependencies being sorted
☔️ info the above errors may be fixable with yarn manypkg fix
```
```shell
$ deno task fix
Task fix node ./node_modules/@manypkg/cli/dist/manypkg-cli.js fix
☔️ success fixed workspaces!
```

This will produce this diff:
```diff
diff --git a/deno.jsonc b/deno.jsonc
index c3e343c..8a16f21 100644
--- a/deno.jsonc
+++ b/deno.jsonc
@@ -8,26 +8,17 @@
     "check": "node ./node_modules/@manypkg/cli/dist/manypkg-cli.js check",
     "fix": "node ./node_modules/@manypkg/cli/dist/manypkg-cli.js fix"
   },
-  "workspace": ["./packages/*"],
+  "workspace": [
+    "./packages/*"
+  ],
   "imports": {
-    "@manypkg/tools": "npm:@manypkg/tools@^4.0.0",
     "@manypkg/find-root": "npm:@manypkg/find-root@^4.0.0",
     "@manypkg/get-packages": "npm:@manypkg/get-packages@4.0.0",
-
-    // First `deno install` without the `cli` package below
-    // Then `deno install` again with `cli` package uncommented
-    // Otherwise you will get this error:
-    // "Failed caching npm package '@manypkg/find-root@4.0.0'"
-
-    // "@manypkg/cli": "npm:@manypkg/cli@^0.4.0",
+    "@manypkg/tools": "npm:@manypkg/tools@^4.0.0",
     "@std/assert": "jsr:@std/assert@1"
   },
   "links": [
     "../../GitHub/fry69/manypkg"
-    // "../../GitHub/fry69/manypkg/packages/cli",
-    // "../../GitHub/fry69/manypkg/packages/get-packages",
-    // "../../GitHub/fry69/manypkg/packages/tools",
-    // "../../GitHub/fry69/manypkg/packages/find-root"
   ],
   "nodeModulesDir": "manual"
 }
 ```

 Note that this sorts the dependencies in `deno.jsonc` alphabetically. But is also deletes comments from `deno.jsonc` which is unfortunate, but currently an acceptable trade-off. Fixing this would require a parsing and building an AST, which seems overkill, but can be done, if needed.

