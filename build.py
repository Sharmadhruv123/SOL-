import os
import re

base_dir = r'd:\SOL'
src_dir = os.path.join(base_dir, 'src')
components_dir = os.path.join(src_dir, 'components')
css_dir = os.path.join(src_dir, 'css')
js_dir = os.path.join(src_dir, 'js')

# Output directory for the final build
public_dir = os.path.join(base_dir, 'public')
os.makedirs(public_dir, exist_ok=True)

# Ensure src directories exist
os.makedirs(css_dir, exist_ok=True)
os.makedirs(js_dir, exist_ok=True)

print("Building HTML...")
with open(os.path.join(src_dir, 'index_template.html'), 'r', encoding='utf-8') as f:
    template = f.read()

def include_component(match):
    filename = match.group(1)
    filepath = os.path.join(components_dir, filename)
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    else:
        print(f"Warning: HTML component {filename} not found!")
        return match.group(0)

# Replace all INCLUDE comments with file content
built_html = re.sub(r'<!-- INCLUDE: (.*?) -->', include_component, template)

with open(os.path.join(public_dir, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(built_html)
print("HTML built successfully.")

print("Building CSS...")
css_files = [f for f in os.listdir(css_dir) if f.endswith('.css')]
css_files.sort() # Ensure predictable order
built_css = "/* Auto-generated CSS from src/css/ */\n"
for f in css_files:
    with open(os.path.join(css_dir, f), 'r', encoding='utf-8') as css_f:
        built_css += f"\n/* --- {f} --- */\n"
        built_css += css_f.read() + "\n"

if css_files:
    with open(os.path.join(public_dir, 'style.css'), 'w', encoding='utf-8') as f:
        f.write(built_css)
    print("CSS built successfully.")
else:
    print("No CSS files found to build.")

print("Building JS...")
js_files = [f for f in os.listdir(js_dir) if f.endswith('.js')]
js_files.sort() # Ensure predictable order
built_js = "/* Auto-generated JS from src/js/ */\n"
for f in js_files:
    with open(os.path.join(js_dir, f), 'r', encoding='utf-8') as js_f:
        built_js += f"\n/* --- {f} --- */\n"
        built_js += js_f.read() + "\n"

if js_files:
    with open(os.path.join(public_dir, 'script.js'), 'w', encoding='utf-8') as f:
        f.write(built_js)
    print("JS built successfully.")
else:
    print("No JS files found to build.")

print("Build complete!")
