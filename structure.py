from pathlib import Path

# Root project folder
root = Path("birthday-journey")

# Folder structure
folders = [
    root / "css",
    root / "js",
    root / "assets" / "images",
    root / "assets" / "audio",
    root / "assets" / "fonts",
]

# Files
files = [
    # Main
    root / "index.html",

    # CSS
    root / "css" / "style.css",
    root / "css" / "animations.css",
    root / "css" / "responsive.css",

    # JavaScript
    root / "js" / "config.js",
    root / "js" / "app.js",
    root / "js" / "transitions.js",
    root / "js" / "effects.js",
    root / "js" / "interactions.js",
    root / "js" / "typing.js",
    root / "js" / "countdown.js",
    root / "js" / "cake.js",

    # Documentation
    root / "README.md",
]

# Create folders
for folder in folders:
    folder.mkdir(parents=True, exist_ok=True)

# Create files
for file in files:
    file.touch(exist_ok=True)

# Success message
print("\n" + "=" * 50)
print("🎂 BIRTHDAY JOURNEY CREATED SUCCESSFULLY!")
print("=" * 50)
print(f"\n📁 Location: {root.absolute()}\n")

# Display project tree
def print_tree(path, prefix=""):
    items = sorted(
        path.iterdir(),
        key=lambda item: (item.is_file(), item.name.lower())
    )

    for index, item in enumerate(items):
        is_last = index == len(items) - 1
        connector = "└── " if is_last else "├── "

        print(prefix + connector + item.name)

        if item.is_dir():
            extension = "    " if is_last else "│   "
            print_tree(item, prefix + extension)


print("birthday-journey/")
print_tree(root)

print("\n✅ All folders and files are ready!")
print("🚀 You can now start building your cinematic birthday website.")