# `sdk` is the projects-sdk source: the flake's input. Bun installs the dependencies, so only Node
# comes from the SDK; its pnpm is the one a pnpm lockfile names, and there is none.
{ pkgs, sdk }:
{
  inherit
    (import "${sdk}/lib/toolchain.nix" {
      inherit pkgs;
      root = ../.;
    })
    nodejs
    ;
  inherit (pkgs) bun;
}
