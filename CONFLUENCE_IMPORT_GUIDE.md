# Confluence Import Guide

This guide explains how to import the product roadmap into Confluence.

## Files Created

1. **CONFLUENCE_ROADMAP.md** - Full detailed roadmap with all acceptance criteria
2. **CONFLUENCE_ROADMAP_FORMATTED.md** - Cleaner version optimized for Confluence (recommended)

---

## Import Methods

### Method 1: Copy-Paste (Recommended)

1. **Open Confluence**
   - Navigate to your space
   - Click "Create" → "Blank Page" or edit an existing page

2. **Switch to Markdown/Storage Format**
   - In Confluence, you can paste the content directly
   - Confluence will auto-format tables when you paste
   - Or use the `/markup` macro to paste in Confluence Storage Format

3. **Copy Content**
   - Open `CONFLUENCE_ROADMAP_FORMATTED.md`
   - Copy the entire content
   - Paste into Confluence editor

4. **Format Tables**
   - Confluence should auto-detect and format the tables
   - If not, use the table button in the editor to create tables manually
   - Or use the `/table` macro

---

### Method 2: Confluence Storage Format

1. **Enable Storage Format View**
   - In Confluence editor, click "..." → "View Storage Format"
   - Or use keyboard shortcut (varies by Confluence version)

2. **Paste Storage Format**
   - The markdown files use Confluence-compatible syntax
   - Tables use `||` for headers and `|` for cells
   - Headings use `h1.`, `h2.`, `h3.` format

3. **Switch Back to Visual Editor**
   - Click "View Visual Format" to see the formatted page

---

### Method 3: Import via Confluence API (Advanced)

If you have API access, you can use the Confluence REST API:

```python
import requests
from requests.auth import HTTPBasicAuth

# Read the markdown file
with open('CONFLUENCE_ROADMAP_FORMATTED.md', 'r') as f:
    content = f.read()

# Convert to Confluence Storage Format (if needed)
# You may need to convert markdown to Confluence Storage Format

# Create page
url = "https://your-domain.atlassian.net/wiki/rest/api/content"
auth = HTTPBasicAuth('email', 'api-token')

data = {
    "type": "page",
    "title": "Product Roadmap - Best Canvas Ever",
    "space": {"key": "SPACEKEY"},
    "body": {
        "storage": {
            "value": content,
            "representation": "storage"
        }
    }
}

response = requests.post(url, json=data, auth=auth)
```

---

## Table Format Reference

Confluence tables use this format:

```
||Header 1||Header 2||Header 3||
|Cell 1|Cell 2|Cell 3|
|Cell 4|Cell 5|Cell 6|
```

**Notes:**
- `||` = Header cells (bold)
- `|` = Regular cells
- Each row on a new line
- No spaces needed around pipes (but they work with spaces too)

---

## Headings Format

Confluence uses:
- `h1.` = Heading 1
- `h2.` = Heading 2
- `h3.` = Heading 3
- `h4.` = Heading 4

---

## Formatting Tips

### Bold Text
```
*bold text*
```

### Italic Text
```
_italic text_
```

### Lists
```
* Item 1
* Item 2
** Sub-item
```

### Code Blocks
```
{code}
code here
{code}
```

### Horizontal Rules
```
----
```

---

## Manual Table Creation (If Paste Doesn't Work)

If tables don't format correctly:

1. **Use Confluence Table Button**
   - Click the table icon in the editor
   - Create table with appropriate columns
   - Copy data from the markdown file

2. **Table Columns Needed:**
   - Epic Summary: Epic Name, Priority, Story Points, Effort, Status, Labels
   - Story Details: Story, Story Points, Priority, Effort, Status, Labels

3. **Copy Data Row by Row**
   - Each row in the markdown file = one table row
   - Split labels by comma if needed

---

## Recommended Page Structure

1. **Create a new page** titled "Product Roadmap - Best Canvas Ever"
2. **Add to navigation** or link from your project space homepage
3. **Set permissions** so team members can view
4. **Add labels** like "roadmap", "product", "planning"
5. **Pin to space** if it's a key document

---

## Updating the Roadmap

### Regular Updates

1. **Update Status Column**
   - Change "Not Started" to "In Progress" or "Done"
   - Use Confluence's status macro if available

2. **Add Progress Comments**
   - Use comments on the page
   - Or add a "Progress Updates" section

3. **Track Changes**
   - Confluence automatically tracks page history
   - View changes via "Page History"

### Bulk Updates

1. **Export to Excel**
   - Copy table data
   - Paste into Excel
   - Make updates
   - Copy back to Confluence

2. **Use Confluence Macros**
   - `/status` macro for status indicators
   - `/info` or `/note` for important updates
   - `/expand` for collapsible sections

---

## Advanced Features

### Add Filters

Use Confluence's table filtering (if available):
- Filter by Priority
- Filter by Status
- Filter by Labels

### Add Charts

Create charts from table data:
1. Export table data
2. Use `/chart` macro
3. Or link to external dashboard

### Link to Jira

If you're using Jira:
1. Link epic names to Jira epics
2. Use `/jira` macro to embed Jira issues
3. Sync status between Jira and Confluence

---

## Troubleshooting

### Tables Not Formatting

**Solution:**
- Use Confluence's table button to create manually
- Or paste into a code block first, then convert
- Check for special characters that might break formatting

### Headings Not Working

**Solution:**
- Use Confluence's heading buttons
- Or manually format using heading styles
- Check that `h1.`, `h2.` syntax is correct

### Content Too Long

**Solution:**
- Break into multiple pages (one per priority level)
- Use `/expand` macros for collapsible sections
- Add a table of contents at the top

### Labels Not Showing

**Solution:**
- Add labels manually in Confluence
- Use the labels panel on the right
- Labels help with search and organization

---

## Best Practices

1. **Keep It Updated**
   - Update status weekly
   - Review monthly
   - Archive completed items

2. **Make It Accessible**
   - Add to space navigation
   - Link from project homepage
   - Share with stakeholders

3. **Add Context**
   - Include overview section
   - Add release phases
   - Link to related documents

4. **Use Macros**
   - `/info` for important notes
   - `/expand` for detailed sections
   - `/jira` to link to issues
   - `/status` for visual indicators

5. **Version Control**
   - Use Confluence's page history
   - Create snapshots for major milestones
   - Document major changes

---

## Quick Start Checklist

- [ ] Create new Confluence page
- [ ] Copy content from `CONFLUENCE_ROADMAP_FORMATTED.md`
- [ ] Paste into Confluence editor
- [ ] Verify tables formatted correctly
- [ ] Check headings are correct
- [ ] Add page labels
- [ ] Set page permissions
- [ ] Add to space navigation
- [ ] Share with team
- [ ] Set up regular update schedule

---

*For Confluence-specific questions, refer to Atlassian's Confluence documentation or contact your Confluence administrator.*
