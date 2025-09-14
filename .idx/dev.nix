# To learn more about how to use Nix to configure your environment
# see: https://developers.google.com/idx/guides/customize-idx-env
{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"

  # Use https://search.nixos.org/packages to find packages
  packages = [
    pkgs.nodejs_20  # For React development
    pkgs.firebase-tools # For Firebase CLI
    pkgs.nodePackages.npm # For package management
  ];

  # Sets environment variables in the workspace
  env = {};

  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "dbaeumer.vscode-eslint" # For linting
      "esbenp.prettier-vscode" # For code formatting
      "bradlc.vscode-tailwindcss" # For Tailwind CSS IntelliSense
      "google.gemini-cli-vscode-ide-companion"
    ];

    # Enable previews
    previews = {
      enable = true;
      previews = {
        web = {
          # Command to start the React development server
          command = ["npm" "run" "dev"];
          manager = "web";
          env = {
            # Use the port provided by IDX for the preview
            PORT = "$PORT";
          };
        };
      };
    };

    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # Install npm dependencies
        npm-install = "npm install";
        # Open relevant files on startup
        default.openFiles = [ "src/App.jsx" ".idx/dev.nix" "README.md" ];
      };

      # Runs when the workspace is (re)started
      onStart = {
        # Start the development server
        start-dev-server = "npm run dev";
      };
    };
  };
}
