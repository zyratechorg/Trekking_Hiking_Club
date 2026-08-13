import os
import glob

html_files = glob.glob('*.html')
for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Change fixed header to sticky header with background
    content = content.replace('header class="fixed w-full top-0 z-50 bg-transparent', 'header class="sticky w-full top-0 z-50 bg-dark border-b border-white/10')
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
print(f"Updated {len(html_files)} HTML files")
