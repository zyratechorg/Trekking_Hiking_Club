import re

with open('treks.html', 'r', encoding='utf-8') as f:
    content = f.read()

# We want to wrap:
# <select class="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg pl-4 pr-10 py-3 text-dark dark:text-white focus:outline-none focus:border-accent transition-colors">
# ...
# </select>
# with a relative div and add the icon.

def replacer(match):
    select_open = match.group(1)
    inner_options = match.group(2)
    
    # Add appearance-none cursor-pointer to the select classes
    select_open = select_open.replace('transition-colors"', 'transition-colors appearance-none cursor-pointer"')
    
    return f"""<div class="relative">
              {select_open}
{inner_options}
              </select>
              <i class="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-sm"></i>
            </div>"""

# Match `<select class="...">\n ... \n </select>`
new_content = re.sub(r'(<select class="[^"]+">)(.*?)(</select>)', replacer, content, flags=re.DOTALL)

with open('treks.html', 'w', encoding='utf-8') as f:
    f.write(new_content)
    
print("Updated treks.html")
