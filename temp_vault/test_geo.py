import requests

url = 'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE2034'
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
r = requests.get(url, headers=headers, timeout=30)
print(f"Status: {r.status_code}")
print(f"URL: {r.url}")
print(f"Length: {len(r.text)}")

# Check if clinical table is in the response
if 'Patient clinical parameters' in r.text:
    print("Found clinical parameters section!")
if 'Bone relapses' in r.text:
    print("Found bone relapses!")
if 'relapse' in r.text.lower():
    print("Found relapse mention")

# Look for the clinical table
import re
# Find "Patient clinical parameters" section
matches = re.findall(r'Patient clinical parameters.{0,500}', r.text)
for m in matches[:3]:
    print(f"--- Match ---\n{m[:200]}")

# Save for inspection
with open('C:\\Users\\Vishwash\\Downloads\\GSE2034_page.html', 'w') as f:
    f.write(r.text)
print("Saved to GSE2034_page.html")
