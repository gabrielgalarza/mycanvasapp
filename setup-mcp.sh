#!/bin/bash

echo "Setting up MCP configuration for Confluence access..."

# Determine OS and set config path
if [[ "$OSTYPE" == "darwin"* ]]; then
    CONFIG_DIR="$HOME/Library/Application Support/Cursor/User/globalStorage"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    CONFIG_DIR="$HOME/.config/Cursor/User/globalStorage"
elif [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    CONFIG_DIR="$APPDATA/Cursor/User/globalStorage"
    echo "Windows detected. Please run this manually or use PowerShell."
    exit 1
else
    echo "Unknown OS: $OSTYPE"
    exit 1
fi

# Create directory if it doesn't exist
mkdir -p "$CONFIG_DIR"
echo "Config directory: $CONFIG_DIR"

# Backup existing config if it exists
if [ -f "$CONFIG_DIR/mcp.json" ]; then
    cp "$CONFIG_DIR/mcp.json" "$CONFIG_DIR/mcp.json.backup"
    echo "✅ Backed up existing config to mcp.json.backup"
fi

# Copy new config
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/mcp-config.json" ]; then
    cp "$SCRIPT_DIR/mcp-config.json" "$CONFIG_DIR/mcp.json"
    echo "✅ MCP configuration updated!"
    echo ""
    echo "📋 Configuration file location:"
    echo "   $CONFIG_DIR/mcp.json"
    echo ""
    echo "⚠️  IMPORTANT: Please restart Cursor completely for changes to take effect."
    echo ""
    echo "After restarting, ask the AI to test the Confluence connection."
else
    echo "❌ Error: mcp-config.json not found in $SCRIPT_DIR"
    exit 1
fi
