import os
import glob

html_files = glob.glob('*.html')
favicon_tag = '  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">'

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if 'rel="icon"' not in content:
        content = content.replace('</title>', f'</title>\n{favicon_tag}')
        with open(file, 'w', encoding='utf-8') as f:
            f.write(content)
            
print(f"Added favicon to {len(html_files)} HTML files")
