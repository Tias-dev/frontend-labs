{
  lib,
  buildNpmPackage,
  runCommand,
  ...
}: let
  fs = lib.fileset;
  npmPackage = buildNpmPackage {
    pname = "store-site";
    version = "1.0.0";
    npmDepsHash = "";
    src = fs.toSource {
      root = ./.;
      fileset = fs.unions [
        ./index.html
        ./public
        ./package-lock.json
        ./package.json
        ./src
        ./tsconfig.json
      ];
    };
  };
in
  runCommand "store-site" {} ''
    mkdir -p $out
    cp -r ${npmPackage}/lib/node_modules/store-site/dist/* $out/
  ''
