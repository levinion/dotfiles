# enable completion
[[ $(uname) == "Darwin" ]] && fpath+=$(brew --prefix)/share/zsh-completions
fpath+=$ZDOTDIR/completions
autoload -Uz compinit

zcompdump="${XDG_CACHE_HOME:-$HOME/.cache}/zsh/zcompdump"
mkdir -p "${zcompdump:h}"
# -i flag to suppress "zsh compinit: insecure directories" warnning
compinit -i -d "$zcompdump"
