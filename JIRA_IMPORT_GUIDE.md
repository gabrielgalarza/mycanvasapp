# Jira Import Guide

This guide explains how to import the product roadmap into Jira.

## Files Created

1. **PRODUCT_ROADMAP_JIRA.md** - Structured roadmap with epics, stories, and acceptance criteria
2. **PRODUCT_ROADMAP_JIRA.csv** - CSV file ready for bulk import into Jira

---

## Import Methods

### Method 1: CSV Import (Recommended for Bulk Import)

1. **Prepare Your Jira Project**
   - Create a new project or use an existing one
   - Ensure you have the following issue types configured:
     - Epic
     - Story
   - Ensure custom fields are set up:
     - Story Points (if not using default)
     - Components (optional)

2. **Import CSV File**
   - Go to **Jira Settings** → **System** → **Import & Export** → **CSV**
   - Or use **Project Settings** → **Import** → **CSV**
   - Select `PRODUCT_ROADMAP_JIRA.csv`
   - Map CSV columns to Jira fields:
     - `Issue Type` → Issue Type
     - `Summary` → Summary
     - `Description` → Description
     - `Priority` → Priority
     - `Story Points` → Story Points
     - `Labels` → Labels (split by comma)
     - `Epic Link` → Epic Link
     - `Component` → Component
     - `Acceptance Criteria` → Description or custom field
   - Review and import

3. **Post-Import Steps**
   - Link stories to their epics (if Epic Link field didn't work)
   - Create sprints and assign stories
   - Add any missing labels
   - Review and adjust story points if needed

---

### Method 2: Manual Creation (Recommended for Small Batches)

Use the structured format in `PRODUCT_ROADMAP_JIRA.md` to create issues manually:

1. **Create Epics First**
   - Create all epics from the "Epic" section
   - Use the Epic name as the summary
   - Add labels, priority, and story points

2. **Create Stories**
   - For each epic, create the associated stories
   - Link stories to their parent epic
   - Copy acceptance criteria into the description
   - Add labels, priority, and story points

3. **Organize**
   - Create a roadmap view
   - Group by epic
   - Filter by priority or labels

---

### Method 3: Jira Automation (For Advanced Users)

Use Jira REST API or automation tools to import:

1. **Parse CSV/JSON**
   - Convert CSV to JSON format
   - Use Jira REST API to create issues
   - Link epics and stories programmatically

2. **Script Example** (Python)
   ```python
   import csv
   from jira import JIRA
   
   jira = JIRA(server='https://your-domain.atlassian.net',
               basic_auth=('email', 'api-token'))
   
   with open('PRODUCT_ROADMAP_JIRA.csv', 'r') as f:
       reader = csv.DictReader(f)
       for row in reader:
           issue_dict = {
               'project': {'key': 'PROJ'},
               'summary': row['Summary'],
               'description': row['Description'],
               'issuetype': {'name': row['Issue Type']},
               'priority': {'name': row['Priority']},
               'customfield_10000': int(row['Story Points'])  # Story Points field ID
           }
           issue = jira.create_issue(fields=issue_dict)
   ```

---

## Field Mapping Reference

| CSV Column | Jira Field | Notes |
|-----------|-----------|-------|
| Issue Type | Issue Type | Epic or Story |
| Summary | Summary | Issue title |
| Description | Description | Full description |
| Priority | Priority | Highest, High, Medium, Low |
| Story Points | Story Points | 1, 2, 3, 5, 8, 13, 21 |
| Labels | Labels | Comma-separated labels |
| Epic Link | Epic Link | Links story to epic |
| Component | Component | Optional component |
| Acceptance Criteria | Description | Add to description field |

---

## Custom Fields Setup

If your Jira instance doesn't have these fields, you may need to:

1. **Story Points**
   - Go to **Settings** → **Issues** → **Fields** → **Story Points**
   - Enable if not already enabled

2. **Epic Link**
   - Go to **Settings** → **Issues** → **Fields** → **Epic Link**
   - Enable if not already enabled

3. **Custom Acceptance Criteria Field** (Optional)
   - Create a custom text field for acceptance criteria
   - Or use the Description field

---

## Labels to Create

Before importing, ensure these labels exist in your Jira project:

**Epic Labels:**
- `epic-mvp`
- `epic-enhancement`
- `epic-future`

**Feature Labels:**
- `backend`
- `frontend`
- `database`
- `realtime`
- `auth`
- `editor`
- `collaboration`
- `mobile`

---

## Sprint Planning

After importing, organize stories into sprints:

### Sprint 1 (MVP Foundation) - 13 points
- Database Setup & Schema Design (5 pts)
- User Authentication - Setup & Registration (6 pts)
- Protected Routes (2 pts)

### Sprint 2 (Core Features) - 13 points
- User Authentication - Complete (2 pts)
- Note CRUD API (5 pts)
- Note List UI (3 pts)
- Lexical Editor Setup (3 pts)

### Sprint 3 (Editor & Sharing) - 15 points
- Basic Formatting Toolbar (5 pts)
- Editor Save Integration (3 pts)
- Editor UI Polish (2 pts)
- Sharing API (5 pts)

### Sprint 4-5 (Real-time) - 21 points
- Socket.io Setup (5 pts)
- Real-time Text Sync (8 pts)
- Presence Indicators (5 pts)
- Live Cursors (3 pts)

---

## Tips for Success

1. **Import Epics First**: Create all epics before importing stories
2. **Verify Epic Links**: After import, verify stories are linked to correct epics
3. **Review Story Points**: Adjust story points based on your team's velocity
4. **Add Dependencies**: Manually link dependent stories after import
5. **Create Roadmap View**: Use Jira's roadmap feature to visualize epics
6. **Set Up Filters**: Create filters by priority, label, or epic for easy navigation

---

## Troubleshooting

### CSV Import Fails
- Check that all required fields are present
- Ensure issue types (Epic, Story) exist in your project
- Verify field names match exactly
- Check for special characters in descriptions

### Epic Links Not Working
- Manually link stories to epics after import
- Use "Link" feature in Jira
- Or use bulk change to update epic links

### Labels Not Applied
- Create labels manually if they don't exist
- Use bulk change to add labels to multiple issues

### Story Points Not Imported
- Verify Story Points field is enabled
- Check field ID matches your Jira instance
- Manually add story points if needed

---

## Next Steps

After importing:

1. ✅ Review all imported issues
2. ✅ Link stories to epics (if needed)
3. ✅ Create sprints and assign stories
4. ✅ Set up board views (Kanban, Scrum)
5. ✅ Create roadmap view
6. ✅ Share roadmap with stakeholders
7. ✅ Start sprint planning!

---

*For questions or issues, refer to Jira's official import documentation or contact your Jira administrator.*
