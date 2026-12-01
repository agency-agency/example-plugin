# example-plugin

The smallest [agency](https://github.com/agency-agency/agency) plugin: one row that registers one command.

Install it from this repository, pinned to a commit:

```
agency install_bundle github:agency-agency/example-plugin#<commit>
agency example.hello
```

Switch it off, on, or remove it:

```
agency set_bundle agency-example-plugin --no-enabled
agency set_bundle agency-example-plugin --enabled
agency remove_bundle agency-example-plugin
```

Three files make the plugin: `package.json` names the patch under `agency.bundle.patch`, `cordis.patch.yml` inserts
the row, and `index.mjs` is the row's code.
