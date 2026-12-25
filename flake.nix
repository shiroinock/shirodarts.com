{
  description = "shirodarts.com";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
  };

  outputs =
    { self, nixpkgs }:
    let
      systems = [
        "aarch64-darwin"
        "x86_64-linux"
        "aarch64-linux"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});

      # Node は 24。pnpm は nixpkgs のもの(package.json の packageManager と major をそろえる)
      toolchain = pkgs: {
        nodejs = pkgs.nodejs_24;
        pnpm = pkgs.pnpm_12;
      };
    in
    {
      packages = forAllSystems (
        pkgs:
        let
          inherit (toolchain pkgs) nodejs pnpm;
        in
        {
          default = pkgs.stdenv.mkDerivation (finalAttrs: {
            pname = "shirodarts-com";
            version = "0-unstable";
            src = ./.;

            nativeBuildInputs = [
              nodejs
              pnpm
              pkgs.pnpmConfigHook
            ];

            # 依存は pnpm-lock.yaml から取り込み、このハッシュで固める。
            # pnpm-lock.yaml を変えたら、ここも直す(CI の「Nix のハッシュ」が知らせる。
            # nix run github:shiroinock/workflows#nix-hashes -- --fix .#default.pnpmDeps で直せる)。
            pnpmDeps = pkgs.fetchPnpmDeps {
              inherit (finalAttrs) pname version src;
              inherit pnpm;
              fetcherVersion = 5;
              hash = "sha256-FqusALagVWsPSZkkqZYsNhBCQWv8XTw1agXEe0EvYT0=";
            };

            buildPhase = ''
              runHook preBuild
              pnpm build
              runHook postBuild
            '';

            installPhase = ''
              runHook preInstall
              cp -r dist $out
              runHook postInstall
            '';
          });
        }
      );

      devShells = forAllSystems (
        pkgs:
        let
          inherit (toolchain pkgs) nodejs pnpm;
        in
        {
          default = pkgs.mkShell {
            packages = [
              nodejs
              pnpm
              pkgs.gitleaks
            ];
          };
        }
      );

      formatter = forAllSystems (pkgs: pkgs.nixfmt);

      checks = forAllSystems (pkgs: {
        default = self.packages.${pkgs.stdenv.hostPlatform.system}.default;
      });
    };
}
