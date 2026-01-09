# Fix MCP Configuration for Confluence Access

## Problem
The current MCP configuration only has Jira scopes, not Confluence scopes. This is why you're getting "The app is not installed on this instance" errors.

## Solution: Update MCP Configuration

I've created a configuration file (`mcp-config.json`) with the proper Confluence scopes. Here's how to apply it:

### Step 1: Locate Cursor's MCP Config File

The MCP configuration file location depends on your OS:

**macOS:**
```bash
~/Library/Application Support/Cursor/User/globalStorage/mcp.json
```

**Windows:**
```bash
%APPDATA%\Cursor\User\globalStorage\mcp.json
```

**Linux:**
```bash
~/.config/Cursor/User/globalStorage/mcp.json
```

### Step 2: Backup Current Config (if exists)

```bash
# macOS/Linux
cp ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json.backup

# Windows (PowerShell)
Copy-Item "$env:APPDATA\Cursor\User\globalStorage\mcp.json" "$env:APPDATA\Cursor\User\globalStorage\mcp.json.backup"
```

### Step 3: Create/Update the Config File

**Option A: Copy the provided config file**

```bash
# macOS/Linux
mkdir -p ~/Library/Application\ Support/Cursor/User/globalStorage
cp mcp-config.json ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json

# Windows (PowerShell)
New-Item -ItemType Directory -Force -Path "$env:APPDATA\Cursor\User\globalStorage"
Copy-Item "mcp-config.json" "$env:APPDATA\Cursor\User\globalStorage\mcp.json"
```

**Option B: Manual Setup via Cursor Settings**

1. Open Cursor Settings (`Cmd/Ctrl + ,`)
2. Search for "MCP" or "Model Context Protocol"
3. Find "MCP Servers" section
4. Edit the "Atlassian" server configuration
5. Add this environment variable:
   ```
   ATLASSIAN_SCOPES=read:confluence-content.all write:confluence-content.all read:confluence-space.summary read:jira-work write:jira-work
   ```

### Step 4: Verify Configuration

The config file should contain:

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
        "ATLASSIAN_EMAIL": "gabrgalarza@gmail.com",
        "ATLASSIAN_API_TOKEN": "YOUR_TOKEN_HERE",
        "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net",
        "ATLASSIAN_SCOPES": "read:confluence-content.all write:confluence-content.all read:confluence-space.summary read:jira-work write:jira-work"
      }
    }
  }
}
```

### Step 5: Restart Cursor

**Important:** Fully quit and restart Cursor for changes to take effect.

### Step 6: Test Connection

After restarting, ask me to test the Confluence connection again.

## Alternative: OAuth Setup (If API Token Doesn't Work)

If the API token approach still doesn't work, you may need to use OAuth which allows explicit scope selection:

### Create OAuth App

1. Go to: https://developer.atlassian.com/console/myapps/
2. Click **"Create"** → **"OAuth 2.0 integration"**
3. Fill in:
   - **Name**: "Cursor MCP Confluence"
   - **Authorization callback URL**: `http://localhost:3000/callback`
   - **Scopes**: 
     - ✅ `read:confluence-content.all`
     - ✅ `write:confluence-content.all`
     - ✅ `read:confluence-space.summary`
     - ✅ `read:jira-work`
     - ✅ `write:jira-work`
4. Save and copy **Client ID** and **Client Secret**

### Update Config for OAuth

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
        "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net",
        "ATLASSIAN_CLIENT_ID": "YOUR_CLIENT_ID",
        "ATLASSIAN_CLIENT_SECRET": "YOUR_CLIENT_SECRET",
        "ATLASSIAN_REDIRECT_URI": "http://localhost:3000/callback"
      }
    }
  }
}
```

## Troubleshooting

### Still Getting 403 Errors?

1. **Verify API Token Permissions:**
   - API tokens inherit your user permissions
   - Make sure your Atlassian account has:
     - Space admin access to the "PR" space
     - Confluence access (not just Jira)

2. **Check Token Validity:**
   - Go to: https://id.atlassian.com/manage-profile/security/api-tokens
   - Verify the token is still active
   - Create a new token if needed

3. **Verify Space Access:**
   - Go to: https://gabrgalarza.atlassian.net/wiki/spaces/PR
   - Make sure you can access the space in your browser
   - Check space permissions

4. **Check MCP Server Logs:**
   - Look for error messages in Cursor's developer console
   - Check if the MCP server is running

### MCP Server Not Starting?

1. **Verify Node.js is installed:**
   ```bash
   node --version
   npm --version
   ```

2. **Test MCP server manually:**
   ```bash
   npx -y @modelcontextprotocol/server-atlassian
   ```

3. **Check network access:**
   - Ensure Cursor can access the internet
   - Check firewall settings

## Quick Setup Script (macOS)

I've created a setup script you can run:

```bash
#!/bin/bash

# Create directory if it doesn't exist
mkdir -p ~/Library/Application\ Support/Cursor/User/globalStorage

# Backup existing config
if [ -f ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json ]; then
    cp ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json.backup
    echo "Backed up existing config"
fi

# Copy new config
cp mcp-config.json ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json

echo "MCP configuration updated!"
echo "Please restart Cursor for changes to take effect."
```

Save this as `setup-mcp.sh` and run:
```bash
chmod +x setup-mcp.sh
./setup-mcp.sh
```

## Next Steps

1. ✅ Update the MCP configuration file
2. ✅ Restart Cursor completely
3. ✅ Ask me to test the Confluence connection
4. ✅ If successful, I'll create the roadmap page!

---

**Note:** The `ATLASSIAN_SCOPES` environment variable tells the MCP server which permissions to request. The scopes included are:
- `read:confluence-content.all` - Read all Confluence content
- `write:confluence-content.all` - Write/create Confluence content
- `read:confluence-space.summary` - Read space information
- `read:jira-work` - Read Jira issues (keeping existing functionality)
- `write:jira-work` - Write Jira issues (keeping existing functionality)
