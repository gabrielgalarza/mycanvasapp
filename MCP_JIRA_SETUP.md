# MCP Jira Setup Guide - Create Tickets via MCP

## Quick Setup Steps

### Step 1: Create an Atlassian API Token

1. Go to: **https://id.atlassian.com/manage-profile/security/api-tokens**
2. Click **"Create API token"**
3. Give it a label (e.g., "Cursor MCP Jira")
4. **Copy the token immediately** (you'll only see it once!)
5. Save it somewhere safe

### Step 2: Configure MCP in Cursor

**Option A: Via Cursor Settings UI (Recommended)**

1. Open Cursor Settings:
   - **macOS**: `Cmd + ,` (or `Cursor` → `Settings`)
   - **Windows/Linux**: `Ctrl + ,`
2. Search for **"MCP"** or **"Model Context Protocol"**
3. Look for **"MCP Servers"** or **"Atlassian"** section
4. Click **"Add Server"** or **"Edit"** if Atlassian already exists
5. Configure with these settings:

**Server Name:** `Atlassian` (or `atlassian`)

**Configuration:**
```json
{
  "command": "npx",
  "args": [
    "-y",
    "@modelcontextprotocol/server-atlassian"
  ],
  "env": {
    "ATLASSIAN_EMAIL": "your-email@example.com",
    "ATLASSIAN_API_TOKEN": "your-api-token-here",
    "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net"
  }
}
```

**Replace:**
- `your-email@example.com` → Your Atlassian account email
- `your-api-token-here` → The API token you just created

**Option B: Manual Config File (If UI doesn't work)**

On macOS, create/edit the config file:

```bash
# Create directory if it doesn't exist
mkdir -p ~/Library/Application\ Support/Cursor/User/globalStorage

# Create/edit MCP config
nano ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json
```

**Paste this configuration:**
```json
{
  "mcpServers": {
    "Atlassian": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-atlassian"
      ],
      "env": {
        "ATLASSIAN_EMAIL": "your-email@example.com",
        "ATLASSIAN_API_TOKEN": "your-api-token-here",
        "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net"
      }
    }
  }
}
```

**Save and close** (in nano: `Ctrl + X`, then `Y`, then `Enter`)

### Step 3: Restart Cursor

**IMPORTANT:** You must completely quit and restart Cursor for MCP changes to take effect.

1. **Quit Cursor completely** (don't just close the window)
   - **macOS**: `Cmd + Q` or `Cursor` → `Quit Cursor`
   - **Windows**: Close all windows and exit from system tray
2. **Reopen Cursor**
3. Wait a few seconds for MCP servers to initialize

### Step 4: Verify MCP Connection

Test if MCP is working by asking me:
```
Can you list my Jira projects?
```

Or:
```
Can you get my Jira projects for the SCRUM project?
```

If you see your projects, MCP is configured correctly! ✅

## Configuration File Locations

Depending on your OS, the MCP config file is located at:

- **macOS**: `~/Library/Application Support/Cursor/User/globalStorage/mcp.json`
- **Windows**: `%APPDATA%\Cursor\User\globalStorage\mcp.json`
- **Linux**: `~/.config/Cursor/User/globalStorage/mcp.json`

## Required Permissions

Your Atlassian account needs:
- ✅ **Jira access** (you already have this since you can access https://gabrgalarza.atlassian.net)
- ✅ **Create issues** permission in the SCRUM project
- ✅ **View projects** permission

## Troubleshooting

### Error: "401 Unauthorized"

**Causes:**
- Wrong email address
- Invalid or expired API token
- Token not copied correctly (extra spaces, missing characters)

**Solution:**
1. Double-check your email matches your Atlassian account
2. Create a new API token
3. Copy the token carefully (no extra spaces)
4. Restart Cursor after updating

### Error: "403 Forbidden"

**Causes:**
- Insufficient permissions in Jira
- Wrong instance URL

**Solution:**
1. Verify you have "Create Issues" permission in SCRUM project
2. Check instance URL is exactly: `https://gabrgalarza.atlassian.net` (no trailing slash)

### MCP Server Not Found

**Causes:**
- Config file not in correct location
- JSON syntax error
- Cursor not restarted

**Solution:**
1. Verify config file location
2. Check JSON is valid (use a JSON validator)
3. Completely quit and restart Cursor

### Can't Find MCP Settings in Cursor

**Solution:**
1. Update Cursor to the latest version
2. Look for "MCP" or "Model Context Protocol" in settings search
3. If not available, use the manual config file method (Option B)

## Testing After Setup

Once configured, test by asking me to:

1. **List projects:**
   ```
   What Jira projects do I have access to?
   ```

2. **Create a test ticket:**
   ```
   Create a test ticket in SCRUM project
   ```

3. **Create your feature request:**
   ```
   Create a Jira ticket in SCRUM for adding "make all text all caps" feature
   ```

## Quick Reference

**API Token URL:** https://id.atlassian.com/manage-profile/security/api-tokens

**Your Instance:** https://gabrgalarza.atlassian.net

**Project Key:** SCRUM

**Config File (macOS):** `~/Library/Application Support/Cursor/User/globalStorage/mcp.json`

## Next Steps

1. ✅ Create API token
2. ✅ Configure MCP in Cursor
3. ✅ Restart Cursor
4. ✅ Test connection
5. ✅ Create Jira tickets! 🎉

---

**Once you've completed these steps, I'll be able to create Jira tickets directly for you!**
