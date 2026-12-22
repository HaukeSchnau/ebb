# `sdk` is the projects-sdk source: the flake's input. bun.lock makes its toolchain Bun, also as `node`.
{ pkgs, sdk }:
import "${sdk}/lib/toolchain.nix" {
  inherit pkgs;
  root = ../.;
}
