This is a Deno workspace test that uses `manypkg` to manage multiple packages in a monorepo style setup.

You will need to have my modified `manypkg` version installed and linked to run the tests, specifically this branch:

https://github.com/fry69/manypkg/tree/feat/deno-support-versions

(I omitted the versions update from the PR branch for brevity, but it is needed for testing, to make sure the modified versions are used)

Note: You will need to install dependencies in a specific order, see `deno.jsonc` for details.