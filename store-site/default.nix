{
  lib,
  buildNpmPackage,
  ...
}: let
  fs = lib.fileset;
  npmPackage = buildNpmPackage {
    pname = "store-site";
    version = "1.0.0";
    npmDepsHash = "sha256-c9/LKmLOtELuogRYlajLuWIHkasKe8xhvmN1bBVSCis=";
    npmFlags = ["--legacy-peer-deps"];
    src = fs.toSource {
      root = ./.;
      fileset = fs.unions [
        ./public
        ./package-lock.json
        ./package.json
        ./src
        ./eslint.config.mjs
        ./next.config.ts
        ./tsconfig.json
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
  npmPackage
