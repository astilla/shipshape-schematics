# Shipshape Schematics

A collection of Angular schematics to aid with Shipshape development.
(Only a `component` one at present)

### Usage inside Shipshape
* Make sure you have the Angular CLI installed:
  * `npm install -g @angular/cli@12` (moving to 13 soon)
* Install the package as a dev dependency if not already installed:
  * `npm install shipshape-schematics --save-dev`
* Create yourself a smart/dumb component:
  * `ng generate shipshape-schematics:component --name MyNewThing`
  * ...will create these files:
```
CREATE my-new-thing-smart.component.html (35 bytes)
CREATE my-new-thing-smart.component.ts (317 bytes)
CREATE my-new-thing.component.html (66 bytes)
CREATE my-new-thing.component.scss (46 bytes)
CREATE my-new-thing.component.spec.po.ts (304 bytes)
CREATE my-new-thing.component.spec.ts (1285 bytes)
CREATE my-new-thing.component.ts (292 bytes)
CREATE my-new-thing.module.ts (304 bytes)
CREATE my-new-thing.stories.ts (366 bytes)
```   

### Development

```
npm install -g @angular/cli@12
npm i -g @angular-devkit/schematics-cli@12
```

#### To make changes & see working locally
* Make changes...
* `npm run build`
* `schematics .:component --name MyNewThing --debug=false`
* Check the files created are correct

#### To publish a new version
* Make changes...
* Remove `package-lock.json`
* Update version in `package.json`
* `npm install`
* Update `CHANGELOG.md`
* `npm run build`
* Publish a release in GitHub
* `npm publish` (only owner can do this)
