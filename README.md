# Shipshape Schematics

A collection of Angular schematics to aid with Shipshape development.
(Only a `component` one at present)

### Running `component` schematic
Build the code...
```
npm run build
```

Run the schematic...
```
$ schematics .:component --name Foo
Debug mode enabled by default for local collections.
    Component: {"name":"Foo","index":1}
CREATE foo-smart.component.html (18 bytes)
CREATE foo-smart.component.ts (263 bytes)
CREATE foo.component.html (50 bytes)
CREATE foo.component.scss (37 bytes)
CREATE foo.component.spec.po.ts (288 bytes)
CREATE foo.component.spec.ts (1160 bytes)
CREATE foo.component.ts (258 bytes)
CREATE foo.module.ts (267 bytes)
CREATE foo.stories.ts (318 bytes)
Dry run enabled by default in debug mode. No files written to disk.
```

### Testing

To test locally, install `@angular-devkit/schematics-cli` globally and use the `schematics` command line tool. That tool acts the same as the `generate` command of the Angular CLI, but also has a debug mode.

Check the documentation with

```bash
schematics --help
```

### Unit Testing

`npm run test` will run the unit tests, using Jasmine as a runner and test framework.

### Publishing

To publish, simply do:

```bash
npm run build
npm publish
```

That's it!
