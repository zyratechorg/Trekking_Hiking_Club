import os
import glob
import re

html_files = glob.glob('*.html')
for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Fix Header Background
    # <header class="sticky w-full top-0 z-50 bg-dark border-b border-white/10 transition-all duration-300 py-4">
    content = re.sub(
        r'<header class="sticky w-full top-0 z-50 bg-dark border-b border-white/10',
        r'<header class="sticky w-full top-0 z-50 bg-white dark:bg-dark border-b border-gray-200 dark:border-white/10',
        content
    )

    # 2. Fix Header Text Colors (only inside header)
    # We'll isolate the header block and replace text-white dark:text-light with text-gray-800 dark:text-light
    header_match = re.search(r'(<header.*?</header>)', content, flags=re.DOTALL)
    if header_match:
        header_block = header_match.group(1)
        # Replace text-white dark:text-light
        header_block = header_block.replace('text-white dark:text-light', 'text-gray-900 dark:text-light')
        # Replace border-white/30 dark:border-light/30 on RTL button
        header_block = header_block.replace('border-white/30 dark:border-light/30', 'border-gray-300 dark:border-light/30')
        # Replace border-white/30 on RTL button (if not using dark prefix yet)
        header_block = header_block.replace('border-white/30 rounded', 'border-gray-300 dark:border-white/30 rounded')
        
        content = content[:header_match.start()] + header_block + content[header_match.end():]

    # 3. Fix Footer Background
    # <footer class="bg-dark text-white pt-20 pb-10 border-t border-white/10">
    # Make it light in light mode and dark in dark mode
    content = re.sub(
        r'<footer class="bg-dark text-white pt-20 pb-10 border-t border-white/10">',
        r'<footer class="bg-light dark:bg-dark text-gray-900 dark:text-white pt-20 pb-10 border-t border-gray-200 dark:border-white/10">',
        content
    )

    # We also need to fix text colors inside the footer so they are legible in light mode
    footer_match = re.search(r'(<footer.*?</footer>)', content, flags=re.DOTALL)
    if footer_match:
        footer_block = footer_match.group(1)
        # Change text-gray-400 to text-gray-600 dark:text-gray-400
        footer_block = footer_block.replace('text-gray-400', 'text-gray-600 dark:text-gray-400')
        # Change bg-white/5 to bg-gray-200 dark:bg-white/5 (social icons, input bg)
        footer_block = footer_block.replace('bg-white/5', 'bg-gray-200 dark:bg-white/5')
        # Change hover:text-white to hover:text-primary dark:hover:text-white
        footer_block = footer_block.replace('hover:text-white', 'hover:text-primary dark:hover:text-white')
        # Change border-white/10 to border-gray-200 dark:border-white/10
        footer_block = footer_block.replace('border-white/10', 'border-gray-300 dark:border-white/10')
        # Form inputs in footer
        footer_block = footer_block.replace('text-white focus:outline-none', 'text-gray-900 dark:text-white focus:outline-none')
        # Bottom text
        footer_block = footer_block.replace('text-gray-500', 'text-gray-600 dark:text-gray-500')
        
        content = content[:footer_match.start()] + footer_block + content[footer_match.end():]

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated header and footer themes across all HTML files.")
