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
        ./public
        ./package-lock.json
        ./package.json
        ./src
        ./eslint.config.mjs
        ./next-env.d.ts
        ./next.config.ts
      ];
    };
    installPhase = ''
      runHook preInstall
      mkdir -p $out
      cp -r out/* $out/
      runHook postInstall
    '';
  };
in
  runCommand "store-site" {} ''
    ls -la ${npmPackage}
  ''
