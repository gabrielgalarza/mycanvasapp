# Quick API Token Update

## Step 1: Get Your API Token

1. Visit: https://id.atlassian.com/manage-profile/security/api-tokens
2. Click **"Create API token"**
3. Label: "Cursor MCP Jira"
4. **Copy the token** (you'll only see it once!)

## Step 2: Update the Config File

Replace `YOUR_API_TOKEN_HERE` in the config file with your actual token.

**Config file location:**
```
~/Library/Application Support/Cursor/User/globalStorage/mcp.json
```

**Quick update command** (replace `YOUR_ACTUAL_TOKEN` with your token):
```bash
sed -i '' 's/YOUR_API_TOKEN_HERE/YOUR_ACTUAL_TOKEN/g' ~/Library/Application\ Support/Cursor/User/globalStorage/mcp.json
```

Or manually edit the file and replace `YOUR_API_TOKEN_HERE` with your token.

## Step 3: Restart Cursor

1. **Quit Cursor completely** (`Cmd + Q`)
2. **Reopen Cursor**
3. Wait a few seconds for MCP to initialize

## Step 4: Test It!

After restarting, ask me:
```
Create a Jira ticket in SCRUM for adding "make all text all caps" feature
```

---

**Once you've added your API token and restarted Cursor, I'll be able to create Jira tickets for you!** 🚀
