import configparser
import json
import os
import subprocess
import sys
from pathlib import Path

roots = [Path.home() / "Desktop", Path(os.environ.get("XDG_DATA_HOME", Path.home() / ".local/share")) / "applications"]
roots.extend(Path(root) / "applications" for root in os.environ.get("XDG_DATA_DIRS", "/usr/local/share:/usr/share").split(":"))
items = []
names = set()
for root in filter(Path.is_dir, roots):
    output = subprocess.check_output(["fd", "-a", "-0", "-e", "desktop", ".", str(root)], text=True)
    for path in filter(None, output.split("\0")):
        entry = configparser.ConfigParser(interpolation=None, strict=False)
        try:
            entry.read(path, encoding="utf-8")
            desktop = entry["Desktop Entry"]
        except (OSError, UnicodeError, configparser.Error, KeyError) as error:
            print(f"{path}: {error}", file=sys.stderr)
            continue
        if desktop.get("NoDisplay", "false").lower() == "true" or desktop.get("Hidden", "false").lower() == "true":
            continue
        name = desktop.get("Name")
        if name and name not in names:
            items.append({"name": name, "path": path})
            names.add(name)
print(json.dumps(items, ensure_ascii=False))
