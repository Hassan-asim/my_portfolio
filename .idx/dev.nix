
{
  pkgs, 
  ... 
}: {
  # The nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"

  # The packages to make available in the environment.
  packages = [
    pkgs.nodejs_20
    pkgs.nodePackages.npm
  ];

  # Environment variables to set in the development environment.
  env = {};

  # VS Code extensions to install.
  idx.extensions = [
    "dbaeumer.vscode-eslint"
  ];

  # Workspace lifecycle hooks.
  idx.workspace = {
    # Runs when a workspace is first created.
    onCreate = {
      npm-install = "npm install";
    };
    # Runs every time the workspace is (re)started.
    onStart = {
      dev-server = "npm run dev";
    };
  };

  # Web preview configuration.
  idx.previews = {
    enable = true;
    previews = {
      web = {
        command = ["npm" "run" "dev" "--" "--port" "$PORT"];
        manager = "web";
      };
    };
  };
}
