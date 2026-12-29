# Catalog Tests

The test suite checks specialist/skill completeness, registry dependency/capability resolution, policy boundaries, examples, YAML fixtures, and local references.

Use Python 3 and install the test-only YAML parser:

```text
python -m pip install -r requirements-test.txt
python -m unittest discover -s tests -v
```

PyYAML is used only by repository validation tests. It is not a toolkit runtime or consumer-project dependency.
