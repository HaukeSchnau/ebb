# `sdk` is the projects-sdk source: the flake's input. bun.lock makes its toolchain Bun and Node.
{ pkgs, sdk }:
import "${sdk}/lib/toolchain.nix" {
  inherit pkgs;
  root = ../.;
}
