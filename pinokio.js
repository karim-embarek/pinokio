module.exports = {
  name: "Setup Ollama + DeepSeek",
  version: "1.0.0",
  description: "Installe Ollama (si pas déjà) et ajoute DeepSeek-Coder au sein de Pinokio.",
  scripts: {
    install: {
      script: `
        if ! command -v ollama >/dev/null; then
          echo "Ollama non trouvé — installe via Homebrew"
          brew install ollama
        fi
        echo "Téléchargement de DeepSeek-Coder 6.7B"
        ollama pull deepseek-coder:6.7b
      `,
      type: "shell"
    }
  },
  start: {
    script: "echo Installation terminée ! Vérifie dans ton terminal avec ollama models",
    type: "message"
  }
}
