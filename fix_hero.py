import os
import glob
import re

html_files = glob.glob('*.html')
target_class = 'class="relative h-[60vh] min-h-[400px] hero-responsive-container flex items-center justify-center text-center overflow-hidden"'

for file in html_files:
    if file in ['index.html', 'home-2.html']:
        continue
        
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace the first occurrence of class attribute containing 'hero-responsive-container'
    # Use re.sub with count=1
    new_content = re.sub(r'class="[^"]*hero-responsive-container[^"]*"', target_class, content, count=1)
    
    if content != new_content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")

print("Done")
