# Package Release Report

## Current package status

The package is `private: true`, has no license selected, and is version `0.2.0-alpha.1`. It is not approved or available for public registry publication.

Package availability on npm could not be determined: `npm view dev-toolkit-v10 version --json` returned HTTP 403 from this environment. Do not claim that `dev-toolkit-v10` is available or reservable.

The tarball smoke test was also blocked: installing the local tarball in a temporary project could not obtain `js-yaml`, with npm returning HTTP 403. Offline installation failed because the dependency response was not cached. This is NOT TESTED, not a package pass.

## Local verification commands

```text
npm ci --ignore-scripts
npm test
python -m pip install --requirement requirements-test.txt
python -m unittest discover -s tests -v
python scripts/validate.py --run-tests
npm run build
npm pack --dry-run --json
npm pack
```

## Clean temporary smoke test

Use a disposable directory and a freshly generated tarball. The exact tarball name is reported by `npm pack`.

```text
node dist/cli/index.js install --target <temporary-project> --adapter github-copilot --dry-run
node dist/cli/index.js install --target <temporary-project> --adapter github-copilot --yes
node dist/cli/index.js doctor --target <temporary-project>
node dist/cli/index.js update --target <temporary-project> --dry-run
node dist/cli/index.js uninstall --target <temporary-project> --dry-run
```

The packaged CLI should also be exercised from the tarball rather than only from the source checkout once a tarball is created.

## Future manual release sequence

Publishing requires an explicit owner decision and is not authorized by this repository:

1. Record the license and finalize `LICENSE`.
2. Set `"private": false` only after the owner approves public publication.
3. Confirm npm package name availability and organization scope.
4. Obtain a successful npm advisory result.
5. Complete hosted Windows/macOS/Linux and Copilot runtime evidence.
6. Review changelog, compatibility matrix, release checklist, provenance, and artifact digest.
7. Obtain named publication approval.
8. Run `npm publish --access public --tag alpha --dry-run`.
9. After separate approval, run `npm publish --access public --tag alpha`.
10. Verify published metadata and installed tarball without exposing credentials.

Do not publish from a pull-request workflow or with repository secrets.
