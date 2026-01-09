# MCP Confluence Setup Guide

## What is MCP?

**Model Context Protocol (MCP)** is a protocol that allows AI assistants (like me) to interact with external services and tools. In Cursor, MCP servers provide access to services like Atlassian (Confluence/Jira), databases, APIs, etc.

## How MCP Works for Confluence

The Atlassian MCP server acts as a bridge between Cursor and your Atlassian Cloud instance. It uses the Atlassian REST API to:
- Read Confluence pages
- Create/update Confluence pages
- Search spaces
- Manage content

## Current Error

The error you're seeing:
```
403 Forbidden. Details: {"code": 403, "message": "The app is not installed on this instance"}
```

This means the MCP server can't authenticate with your Atlassian instance because:
1. The Atlassian app/connect app isn't installed
2. API tokens/credentials aren't configured
3. OAuth isn't set up properly

## Required Setup Steps

### Option 1: API Token Authentication (Recommended)

This is the simplest method for personal/small team use.

#### Step 1: Create an API Token

1. Go to: https://id.atlassian.com/manage-profile/security/api-tokens
2. Click **"Create API token"**
3. Give it a label (e.g., "Cursor MCP")
4. Copy the token (you'll only see it once!)

#### Step 2: Configure MCP in Cursor

MCP configuration in Cursor is typically in one of these locations:

**For Cursor Settings:**
1. Open Cursor Settings (Cmd/Ctrl + ,)
2. Search for "MCP" or "Model Context Protocol"
3. Find "Atlassian" or "MCP Servers" section
4. Add/edit the Atlassian MCP server configuration

**Configuration Format:**
```json
{
  "mcpServers": {
    "atlassian": {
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

**Or in Cursor's config file** (usually `~/.cursor/mcp.json` or similar):
```json
{
  "mcpServers": {
    "Atlassian": {
      "url": "https://gabrgalarza.atlassian.net",
      "auth": {
        "type": "basic",
        "email": "your-email@example.com",
        "apiToken": "your-api-token-here"
      }
    }
  }
}
```

### Option 2: OAuth 2.0 (For Production/Enterprise)

More secure but requires app registration.

#### Step 1: Register an OAuth App

1. Go to: https://developer.atlassian.com/console/myapps/
2. Click **"Create"** → **"OAuth 2.0 integration"**
3. Fill in:
   - **Name**: "Cursor MCP Integration"
   - **Authorization callback URL**: `http://localhost:3000/callback` (or your callback URL)
   - **Scopes**: 
     - `read:confluence-content.all`
     - `write:confluence-content.all`
     - `read:confluence-space.summary`
4. Save and note your **Client ID** and **Client Secret**

#### Step 2: Configure OAuth in MCP

```json
{
  "mcpServers": {
    "atlassian": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-atlassian"
      ],
      "env": {
        "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net",
        "ATLASSIAN_CLIENT_ID": "your-client-id",
        "ATLASSIAN_CLIENT_SECRET": "your-client-secret",
        "ATLASSIAN_REDIRECT_URI": "http://localhost:3000/callback"
      }
    }
  }
}
```

### Option 3: Atlassian Connect App (Advanced)

For full integration with Connect apps, you'd need to:
1. Create a Connect app in Atlassian
2. Install it in your instance
3. Configure the app's authentication

This is more complex and usually not needed for basic MCP access.

## Finding Your MCP Configuration Location

The exact location depends on your Cursor version:

### macOS
- `~/Library/Application Support/Cursor/User/globalStorage/mcp.json`
- Or in Cursor Settings UI: `Cmd + ,` → Search "MCP"

### Windows
- `%APPDATA%\Cursor\User\globalStorage\mcp.json`
- Or in Cursor Settings UI: `Ctrl + ,` → Search "MCP"

### Linux
- `~/.config/Cursor/User/globalStorage/mcp.json`
- Or in Cursor Settings UI: `Ctrl + ,` → Search "MCP"

## Verification Steps

After configuring:

1. **Restart Cursor** completely (quit and reopen)

2. **Test the connection** by asking me to:
   - List your Confluence spaces
   - Get a page from Confluence
   - Create a test page

3. **Check MCP Server Status**:
   - In Cursor, look for MCP server status indicators
   - Check for any error messages in the console/logs

## Required Permissions/Scopes

The MCP server needs these Confluence permissions:

- ✅ **Read content** - To read pages
- ✅ **Write content** - To create/update pages
- ✅ **Read spaces** - To list and access spaces
- ✅ **Read users** - To get user information

## Troubleshooting

### Error: "The app is not installed on this instance"

**Solution:**
- This usually means authentication isn't working
- Verify your API token is correct
- Check that your email matches your Atlassian account
- Ensure the instance URL is correct (no trailing slash)

### Error: "403 Forbidden"

**Possible causes:**
- Invalid API token
- Token expired or revoked
- Insufficient permissions
- Wrong instance URL

**Solution:**
- Generate a new API token
- Verify you have admin/space admin permissions
- Check the instance URL format

### Error: "401 Unauthorized"

**Solution:**
- Your credentials are wrong
- API token is invalid
- Email doesn't match your Atlassian account

### MCP Server Not Found

**Solution:**
- Ensure the MCP server package is installed
- Check the command path in configuration
- Verify Cursor has network access

## Alternative: Manual Setup Script

If the UI configuration doesn't work, you can try creating the config file directly:

```bash
# Create config directory (if it doesn't exist)
mkdir -p ~/.cursor/User/globalStorage

# Create/Edit MCP config
cat > ~/.cursor/User/globalStorage/mcp.json << EOF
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
        "ATLASSIAN_API_TOKEN": "your-api-token",
        "ATLASSIAN_INSTANCE_URL": "https://gabrgalarza.atlassian.net"
      }
    }
  }
}
EOF
```

Then restart Cursor.

## Testing the Configuration

Once configured, test with these commands:

1. **List spaces:**
   ```
   Can you list my Confluence spaces?
   ```

2. **Get a page:**
   ```
   Can you get page [PAGE_ID] from Confluence?
   ```

3. **Create a test page:**
   ```
   Can you create a test page in space PR?
   ```

## Next Steps

1. ✅ Create API token at https://id.atlassian.com/manage-profile/security/api-tokens
2. ✅ Configure MCP in Cursor settings
3. ✅ Restart Cursor
4. ✅ Test the connection
5. ✅ Create the roadmap page!

## Need Help?

If you're still having issues:

1. **Check Cursor's MCP documentation** - Look for MCP setup guides
2. **Check Atlassian API status** - Ensure APIs are accessible
3. **Verify permissions** - Make sure your account has space admin access
4. **Check logs** - Look for error messages in Cursor's developer console

## Quick Reference

**API Token URL:** https://id.atlassian.com/manage-profile/security/api-tokens

**Your Instance:** https://gabrgalarza.atlassian.net

**Space Key:** PR

**Required Scopes:**
- Read Confluence content
- Write Confluence content
- Read spaces

---

Once configured, I'll be able to create the Confluence page directly for you! 🚀
