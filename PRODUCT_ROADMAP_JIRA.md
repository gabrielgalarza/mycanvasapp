# Product Roadmap - Best Canvas Ever (Jira Format)

## How to Use This Document

This roadmap is structured for easy import into Jira. Each feature is broken down into:
- **Epics**: Large features that span multiple sprints
- **Stories**: Individual user stories with acceptance criteria
- **Story Points**: Estimated using Fibonacci scale (1, 2, 3, 5, 8, 13, 21)

### Import Options:
1. **CSV Import**: Use `PRODUCT_ROADMAP_JIRA.csv` for bulk import
2. **Manual Creation**: Use the structured format below to create issues manually
3. **Jira Automation**: Use the JSON structure for API-based import

---

## 📋 Epic Structure

### Epic Labels:
- `epic-mvp` - MVP features (High Priority)
- `epic-enhancement` - Medium Priority features
- `epic-future` - Low Priority features

### Story Labels:
- `backend` - Backend/API work
- `frontend` - Frontend/UI work
- `database` - Database schema/migrations
- `realtime` - Real-time features
- `auth` - Authentication/authorization
- `editor` - Editor functionality
- `collaboration` - Collaboration features
- `mobile` - Mobile/responsive work

---

## 🔴 EPIC 1: MVP Foundation (High Priority)

### Epic: Database Setup & Schema Design
**Priority:** Highest  
**Story Points:** 5  
**Labels:** `epic-mvp`, `database`, `backend`  
**Sprint:** Sprint 1

#### Story 1.1: Design Prisma Schema
**Story Points:** 3  
**Labels:** `database`, `backend`  
**Acceptance Criteria:**
- [ ] Create User model with email, name, password hash, timestamps
- [ ] Create Note model with title, content, authorId, timestamps
- [ ] Create Share model for note sharing with permissions (read/write)
- [ ] Create Session model for NextAuth.js
- [ ] Set up proper relationships and foreign keys
- [ ] Add indexes for performance (email, noteId, userId)
- [ ] Create initial migration

#### Story 1.2: Database Configuration
**Story Points:** 2  
**Labels:** `database`, `backend`  
**Acceptance Criteria:**
- [ ] Configure SQLite for development
- [ ] Configure PostgreSQL for production
- [ ] Set up environment variables for database URLs
- [ ] Test database connection
- [ ] Generate Prisma client

---

### Epic: User Authentication & Authorization
**Priority:** Highest  
**Story Points:** 8  
**Labels:** `epic-mvp`, `auth`, `backend`, `frontend`  
**Sprint:** Sprint 1-2

#### Story 2.1: NextAuth.js Setup
**Story Points:** 3  
**Labels:** `auth`, `backend`  
**Acceptance Criteria:**
- [ ] Install and configure NextAuth.js
- [ ] Set up credentials provider
- [ ] Configure session strategy (JWT)
- [ ] Create API route for authentication
- [ ] Set up environment variables (NEXTAUTH_SECRET, NEXTAUTH_URL)
- [ ] Test login/logout flow

#### Story 2.2: User Registration
**Story Points:** 3  
**Labels:** `auth`, `backend`, `frontend`  
**Acceptance Criteria:**
- [ ] Create registration API endpoint
- [ ] Implement password hashing (bcrypt)
- [ ] Add email validation
- [ ] Create registration form UI
- [ ] Add error handling and validation messages
- [ ] Test registration flow

#### Story 2.3: Protected Routes & Middleware
**Story Points:** 2  
**Labels:** `auth`, `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Create authentication middleware
- [ ] Protect dashboard routes
- [ ] Implement redirect for unauthenticated users
- [ ] Add user session context provider
- [ ] Test route protection

---

### Epic: Note Creation & Management
**Priority:** Highest  
**Story Points:** 8  
**Labels:** `epic-mvp`, `backend`, `frontend`, `editor`  
**Sprint:** Sprint 2

#### Story 3.1: Note CRUD API
**Story Points:** 5  
**Labels:** `backend`, `database`  
**Acceptance Criteria:**
- [ ] Create POST /api/notes endpoint (create note)
- [ ] Create GET /api/notes endpoint (list user's notes)
- [ ] Create GET /api/notes/[id] endpoint (get single note)
- [ ] Create PUT /api/notes/[id] endpoint (update note)
- [ ] Create DELETE /api/notes/[id] endpoint (delete note)
- [ ] Add authorization checks (users can only access their notes)
- [ ] Add input validation
- [ ] Add error handling

#### Story 3.2: Note List UI
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create notes list page
- [ ] Display note title, preview, last modified date
- [ ] Add "Create New Note" button
- [ ] Add delete note functionality
- [ ] Add loading and error states
- [ ] Make it responsive

---

### Epic: Basic Text Editor with Formatting
**Priority:** Highest  
**Story Points:** 13  
**Labels:** `epic-mvp`, `editor`, `frontend`  
**Sprint:** Sprint 2-3

#### Story 4.1: Lexical Editor Setup
**Story Points:** 3  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Install Lexical and required packages
- [ ] Create basic editor component
- [ ] Set up editor state management
- [ ] Integrate with note save functionality
- [ ] Test basic text input

#### Story 4.2: Basic Formatting Toolbar
**Story Points:** 5  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Add bold formatting button
- [ ] Add italic formatting button
- [ ] Add underline formatting button
- [ ] Add text color picker
- [ ] Create formatting toolbar UI
- [ ] Test all formatting options

#### Story 4.3: Editor Save Integration
**Story Points:** 3  
**Labels:** `editor`, `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Implement auto-save (debounced)
- [ ] Add manual save button
- [ ] Show save status indicator
- [ ] Handle save errors gracefully
- [ ] Test save functionality

#### Story 4.4: Editor UI Polish
**Story Points:** 2  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Style editor to match design system
- [ ] Add proper spacing and padding
- [ ] Ensure editor is responsive
- [ ] Add focus states and transitions

---

### Epic: Note Sharing & Permissions
**Priority:** Highest  
**Story Points:** 8  
**Labels:** `epic-mvp`, `collaboration`, `backend`, `frontend`  
**Sprint:** Sprint 3

#### Story 5.1: Sharing API
**Story Points:** 5  
**Labels:** `backend`, `database`, `collaboration`  
**Acceptance Criteria:**
- [ ] Create POST /api/notes/[id]/share endpoint
- [ ] Create GET /api/notes/[id]/shares endpoint (list shares)
- [ ] Create DELETE /api/notes/[id]/share/[userId] endpoint
- [ ] Support read-only and read-write permissions
- [ ] Add authorization (only note owner can share)
- [ ] Update note access checks to include shared notes

#### Story 5.2: Sharing UI
**Story Points:** 3  
**Labels:** `frontend`, `collaboration`  
**Acceptance Criteria:**
- [ ] Add "Share" button to note editor
- [ ] Create share modal/dialog
- [ ] Add user search/selection
- [ ] Add permission selector (read/write)
- [ ] Display list of users with access
- [ ] Add remove share functionality

---

### Epic: Real-time Collaboration
**Priority:** Highest  
**Story Points:** 21  
**Labels:** `epic-mvp`, `realtime`, `collaboration`, `backend`, `frontend`  
**Sprint:** Sprint 4-5

#### Story 6.1: Socket.io Server Setup
**Story Points:** 5  
**Labels:** `backend`, `realtime`  
**Acceptance Criteria:**
- [ ] Install Socket.io server
- [ ] Create Socket.io server endpoint
- [ ] Set up authentication for socket connections
- [ ] Create room management (one room per note)
- [ ] Handle connection/disconnection events
- [ ] Test basic socket connection

#### Story 6.2: Real-time Text Sync
**Story Points:** 8  
**Labels:** `backend`, `frontend`, `realtime`, `editor`  
**Acceptance Criteria:**
- [ ] Implement operational transform or CRDT for conflict resolution
- [ ] Send text changes to server on edit
- [ ] Broadcast changes to all connected clients
- [ ] Apply remote changes to local editor
- [ ] Handle concurrent edits without conflicts
- [ ] Test with multiple users editing simultaneously

#### Story 6.3: Presence Indicators
**Story Points:** 5  
**Labels:** `frontend`, `realtime`, `collaboration`  
**Acceptance Criteria:**
- [ ] Show list of users currently viewing note
- [ ] Display user avatars/names
- [ ] Update presence in real-time (join/leave)
- [ ] Style presence indicator UI
- [ ] Test presence updates

#### Story 6.4: Live Cursors
**Story Points:** 3  
**Labels:** `frontend`, `realtime`, `collaboration`  
**Acceptance Criteria:**
- [ ] Track cursor position for each user
- [ ] Send cursor position updates to server
- [ ] Display colored cursors for other users
- [ ] Show user name/avatar on cursor
- [ ] Test cursor synchronization

---

## 🟡 EPIC 2: Enhanced Experience (Medium Priority)

### Epic: Note Organization
**Priority:** High  
**Story Points:** 13  
**Labels:** `epic-enhancement`, `backend`, `frontend`, `database`  
**Sprint:** Sprint 6-7

#### Story 7.1: Folders Database Schema
**Story Points:** 3  
**Labels:** `database`, `backend`  
**Acceptance Criteria:**
- [ ] Create Folder model in Prisma schema
- [ ] Add folderId to Note model
- [ ] Support nested folders (parentId)
- [ ] Create migration
- [ ] Add folder CRUD API endpoints

#### Story 7.2: Folders UI
**Story Points:** 5  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create folder sidebar/navigation
- [ ] Add create folder functionality
- [ ] Add move note to folder functionality
- [ ] Display folder hierarchy
- [ ] Add folder rename/delete

#### Story 7.3: Tags System
**Story Points:** 5  
**Labels:** `database`, `backend`, `frontend`  
**Acceptance Criteria:**
- [ ] Create Tag model and NoteTag junction table
- [ ] Add tag CRUD API endpoints
- [ ] Create tag input UI (autocomplete)
- [ ] Display tags on notes
- [ ] Add filter by tag functionality

---

### Epic: Search Functionality
**Priority:** High  
**Story Points:** 8  
**Labels:** `epic-enhancement`, `backend`, `frontend`  
**Sprint:** Sprint 7

#### Story 8.1: Search API
**Story Points:** 5  
**Labels:** `backend`, `database`  
**Acceptance Criteria:**
- [ ] Create GET /api/search endpoint
- [ ] Implement full-text search (PostgreSQL tsvector or similar)
- [ ] Support search by title, content, tags
- [ ] Add filters (date range, author, folder)
- [ ] Return ranked results
- [ ] Add pagination

#### Story 8.2: Search UI
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create search bar component
- [ ] Display search results with highlights
- [ ] Add search filters UI
- [ ] Show "no results" state
- [ ] Add keyboard shortcuts (Cmd/Ctrl + K)

---

### Epic: Export Functionality
**Priority:** Medium  
**Story Points:** 8  
**Labels:** `epic-enhancement`, `backend`, `frontend`  
**Sprint:** Sprint 8

#### Story 9.1: Export API
**Story Points:** 5  
**Labels:** `backend`  
**Acceptance Criteria:**
- [ ] Create GET /api/notes/[id]/export endpoint
- [ ] Support PDF export (using library like pdfkit or puppeteer)
- [ ] Support Markdown export
- [ ] Support plain text export
- [ ] Handle formatting preservation
- [ ] Add error handling

#### Story 9.2: Export UI
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Add "Export" button to note editor
- [ ] Create export format selector
- [ ] Show export progress/loading
- [ ] Trigger file download
- [ ] Test all export formats

---

### Epic: Version History
**Priority:** High  
**Story Points:** 13  
**Labels:** `epic-enhancement`, `backend`, `frontend`, `database`  
**Sprint:** Sprint 8-9

#### Story 10.1: Version Storage
**Story Points:** 5  
**Labels:** `database`, `backend`  
**Acceptance Criteria:**
- [ ] Create NoteVersion model
- [ ] Implement version snapshots (on save or time interval)
- [ ] Create version API endpoints
- [ ] Add version comparison logic
- [ ] Set up version retention policy

#### Story 10.2: Version History UI
**Story Points:** 5  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create version history sidebar/panel
- [ ] Display list of versions with timestamps
- [ ] Show version preview
- [ ] Add "Restore Version" functionality
- [ ] Add version comparison view

#### Story 10.3: Enhanced Undo/Redo
**Story Points:** 3  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Implement robust undo/redo in Lexical
- [ ] Add undo/redo keyboard shortcuts
- [ ] Show undo/redo state in UI
- [ ] Test undo/redo with real-time sync

---

### Epic: Advanced Formatting
**Priority:** Medium  
**Story Points:** 13  
**Labels:** `epic-enhancement`, `editor`, `frontend`  
**Sprint:** Sprint 9-10

#### Story 11.1: Rich Text Formatting
**Story Points:** 8  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Add heading support (H1, H2, H3)
- [ ] Add ordered and unordered lists
- [ ] Add link insertion/editing
- [ ] Add blockquote support
- [ ] Add code block support
- [ ] Update formatting toolbar

#### Story 11.2: Media Support
**Story Points:** 5  
**Labels:** `editor`, `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Add image upload functionality
- [ ] Create image storage (local or cloud)
- [ ] Add image insertion in editor
- [ ] Support image resizing
- [ ] Add alt text support

---

### Epic: Templates System
**Priority:** Medium  
**Story Points:** 8  
**Labels:** `epic-enhancement`, `backend`, `frontend`  
**Sprint:** Sprint 10

#### Story 12.1: Templates API
**Story Points:** 3  
**Labels:** `backend`, `database`  
**Acceptance Criteria:**
- [ ] Create Template model
- [ ] Add template CRUD API endpoints
- [ ] Create default templates (meeting notes, todo, project plan)
- [ ] Support user-created templates

#### Story 12.2: Templates UI
**Story Points:** 5  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create template gallery
- [ ] Add "Create from Template" option
- [ ] Show template preview
- [ ] Allow users to save notes as templates
- [ ] Add template management page

---

### Epic: Comments & Annotations
**Priority:** Medium  
**Story Points:** 13  
**Labels:** `epic-enhancement`, `collaboration`, `realtime`, `backend`, `frontend`  
**Sprint:** Sprint 11-12

#### Story 13.1: Comments API
**Story Points:** 5  
**Labels:** `backend`, `database`  
**Acceptance Criteria:**
- [ ] Create Comment model
- [ ] Add comment CRUD API endpoints
- [ ] Support threaded comments (replies)
- [ ] Add comment reactions (optional)
- [ ] Integrate with real-time sync

#### Story 13.2: Comments UI
**Story Points:** 8  
**Labels:** `frontend`, `realtime`, `collaboration`  
**Acceptance Criteria:**
- [ ] Create comment sidebar/panel
- [ ] Add comment insertion at text selection
- [ ] Display comments with author and timestamp
- [ ] Support comment editing/deletion
- [ ] Show real-time comment updates
- [ ] Add comment notifications

---

### Epic: Mobile Responsive Design
**Priority:** Medium  
**Story Points:** 8  
**Labels:** `epic-enhancement`, `frontend`, `mobile`  
**Sprint:** Sprint 12

#### Story 14.1: Responsive Layout
**Story Points:** 5  
**Labels:** `frontend`, `mobile`  
**Acceptance Criteria:**
- [ ] Make editor responsive (mobile, tablet, desktop)
- [ ] Optimize toolbar for touch devices
- [ ] Add mobile navigation menu
- [ ] Test on various screen sizes
- [ ] Fix mobile-specific UI issues

#### Story 14.2: Touch Interactions
**Story Points:** 3  
**Labels:** `frontend`, `mobile`, `editor`  
**Acceptance Criteria:**
- [ ] Optimize editor for touch input
- [ ] Add swipe gestures where appropriate
- [ ] Test on real mobile devices
- [ ] Ensure proper touch target sizes

---

## 🟢 EPIC 3: Future Enhancements (Low Priority)

### Epic: Dark Mode & Themes
**Priority:** Low  
**Story Points:** 5  
**Labels:** `epic-future`, `frontend`  
**Sprint:** Future

#### Story 15.1: Dark Mode Implementation
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create dark mode color palette
- [ ] Implement theme toggle
- [ ] Persist theme preference
- [ ] Support system preference detection
- [ ] Test all UI components in dark mode

#### Story 15.2: Theme Customization
**Story Points:** 2  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Allow users to customize theme colors
- [ ] Create theme settings page
- [ ] Save theme preferences
- [ ] Preview theme changes

---

### Epic: Keyboard Shortcuts
**Priority:** Low  
**Story Points:** 3  
**Labels:** `epic-future`, `frontend`, `editor`  
**Sprint:** Future

#### Story 16.1: Shortcut System
**Story Points:** 3  
**Labels:** `frontend`, `editor`  
**Acceptance Criteria:**
- [ ] Implement keyboard shortcut handler
- [ ] Add shortcuts for: save (Cmd/Ctrl+S), new note (Cmd/Ctrl+N), search (Cmd/Ctrl+K)
- [ ] Add formatting shortcuts (bold, italic, etc.)
- [ ] Create shortcuts help modal
- [ ] Allow custom shortcut configuration

---

### Epic: Analytics & Insights
**Priority:** Low  
**Story Points:** 8  
**Labels:** `epic-future`, `backend`, `frontend`  
**Sprint:** Future

#### Story 17.1: Analytics Tracking
**Story Points:** 5  
**Labels:** `backend`, `database`  
**Acceptance Criteria:**
- [ ] Track note statistics (word count, character count)
- [ ] Track edit frequency
- [ ] Track collaboration metrics
- [ ] Store analytics data

#### Story 17.2: Analytics UI
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create analytics dashboard
- [ ] Display note statistics
- [ ] Show collaboration insights
- [ ] Add charts/visualizations

---

### Epic: API & Webhooks
**Priority:** Low  
**Story Points:** 13  
**Labels:** `epic-future`, `backend`  
**Sprint:** Future

#### Story 18.1: REST API
**Story Points:** 8  
**Labels:** `backend`  
**Acceptance Criteria:**
- [ ] Design REST API structure
- [ ] Implement API authentication (API keys)
- [ ] Create comprehensive API documentation
- [ ] Add rate limiting
- [ ] Test all API endpoints

#### Story 18.2: Webhooks
**Story Points:** 5  
**Labels:** `backend`  
**Acceptance Criteria:**
- [ ] Create webhook subscription system
- [ ] Support webhook events (note created, updated, shared)
- [ ] Add webhook retry logic
- [ ] Create webhook management UI
- [ ] Test webhook delivery

---

### Epic: Offline Mode
**Priority:** Low  
**Story Points:** 21  
**Labels:** `epic-future`, `frontend`, `backend`  
**Sprint:** Future

#### Story 19.1: Service Worker Setup
**Story Points:** 5  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Set up service worker
- [ ] Cache static assets
- [ ] Implement offline detection
- [ ] Show offline indicator

#### Story 19.2: Offline Storage
**Story Points:** 8  
**Labels:** `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Implement IndexedDB for offline storage
- [ ] Queue edits when offline
- [ ] Sync changes when online
- [ ] Handle conflict resolution

#### Story 19.3: Offline UI
**Story Points:** 8  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Create offline mode UI
- [ ] Show sync status
- [ ] Display queued changes
- [ ] Handle sync errors gracefully

---

### Epic: Drawing & Sketches
**Priority:** Low  
**Story Points:** 21  
**Labels:** `epic-future`, `editor`, `realtime`, `frontend`  
**Sprint:** Future

#### Story 20.1: Canvas Integration
**Story Points:** 8  
**Labels:** `editor`, `frontend`  
**Acceptance Criteria:**
- [ ] Integrate drawing canvas library
- [ ] Add canvas to editor
- [ ] Implement drawing tools (pen, shapes, colors)
- [ ] Save drawings to note

#### Story 20.2: Real-time Drawing Sync
**Story Points:** 13  
**Labels:** `realtime`, `backend`, `frontend`  
**Acceptance Criteria:**
- [ ] Sync drawing strokes in real-time
- [ ] Handle concurrent drawing
- [ ] Optimize drawing data transfer
- [ ] Test collaborative drawing

---

### Epic: Voice Notes
**Priority:** Low  
**Story Points:** 21  
**Labels:** `epic-future`, `frontend`, `backend`  
**Sprint:** Future

#### Story 21.1: Audio Recording
**Story Points:** 8  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Implement audio recording in browser
- [ ] Create recording UI
- [ ] Store audio files
- [ ] Play recorded audio

#### Story 21.2: Transcription
**Story Points:** 13  
**Labels:** `backend`, `frontend`  
**Acceptance Criteria:**
- [ ] Integrate transcription API (e.g., OpenAI Whisper, Google Speech-to-Text)
- [ ] Transcribe audio to text
- [ ] Insert transcription into note
- [ ] Handle transcription errors
- [ ] Add transcription settings

---

### Epic: Note Linking
**Priority:** Low  
**Story Points:** 8  
**Labels:** `epic-future`, `editor`, `frontend`, `backend`  
**Sprint:** Future

#### Story 22.1: Link System
**Story Points:** 5  
**Labels:** `editor`, `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Implement note link syntax ([[note title]])
- [ ] Parse links in editor
- [ ] Create link API endpoints
- [ ] Display linked notes

#### Story 22.2: Knowledge Graph
**Story Points:** 3  
**Labels:** `frontend`  
**Acceptance Criteria:**
- [ ] Visualize note connections
- [ ] Create graph view UI
- [ ] Show backlinks
- [ ] Navigate through linked notes

---

### Epic: Email Notifications
**Priority:** Low  
**Story Points:** 8  
**Labels:** `epic-future`, `backend`  
**Sprint:** Future

#### Story 23.1: Email Service Integration
**Story Points:** 5  
**Labels:** `backend`  
**Acceptance Criteria:**
- [ ] Integrate email service (SendGrid, Resend, etc.)
- [ ] Create email templates
- [ ] Send share notifications
- [ ] Send collaboration notifications
- [ ] Add email preferences

#### Story 23.2: Notification Settings
**Story Points:** 3  
**Labels:** `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Create notification settings page
- [ ] Allow users to configure notification types
- [ ] Add unsubscribe functionality
- [ ] Test email delivery

---

### Epic: Mobile App
**Priority:** Low  
**Story Points:** 34  
**Labels:** `epic-future`, `mobile`  
**Sprint:** Future

#### Story 24.1: React Native Setup
**Story Points:** 8  
**Labels:** `mobile`  
**Acceptance Criteria:**
- [ ] Set up React Native project
- [ ] Configure iOS and Android builds
- [ ] Set up navigation
- [ ] Configure API client

#### Story 24.2: Core Features
**Story Points:** 13  
**Labels:** `mobile`  
**Acceptance Criteria:**
- [ ] Implement authentication
- [ ] Create note list view
- [ ] Create note editor
- [ ] Add offline support
- [ ] Test on iOS and Android

#### Story 24.3: Native Features
**Story Points:** 13  
**Labels:** `mobile`  
**Acceptance Criteria:**
- [ ] Add push notifications
- [ ] Implement native sharing
- [ ] Add camera integration
- [ ] Optimize for mobile performance

---

### Epic: AI Features
**Priority:** Low  
**Story Points:** 21  
**Labels:** `epic-future`, `backend`, `frontend`  
**Sprint:** Future

#### Story 25.1: AI Integration
**Story Points:** 8  
**Labels:** `backend`  
**Acceptance Criteria:**
- [ ] Integrate AI API (OpenAI, Anthropic, etc.)
- [ ] Create AI service layer
- [ ] Add API key management
- [ ] Implement rate limiting

#### Story 25.2: AI Features
**Story Points:** 13  
**Labels:** `frontend`, `backend`  
**Acceptance Criteria:**
- [ ] Add auto-summarization feature
- [ ] Add writing suggestions
- [ ] Add smart template generation
- [ ] Create AI features UI
- [ ] Test AI responses

---

## 📊 Story Points Reference

**Fibonacci Scale:**
- 1 point = Very simple task (few hours)
- 2 points = Simple task (half day)
- 3 points = Small task (1 day)
- 5 points = Medium task (2-3 days)
- 8 points = Large task (1 week)
- 13 points = Very large task (2 weeks)
- 21 points = Epic-sized task (3+ weeks)

---

## 🎯 Sprint Planning Guide

### Sprint 1 (MVP Foundation)
- Database Setup & Schema Design (5 pts)
- User Authentication - Setup & Registration (6 pts)
- Protected Routes (2 pts)
**Total: 13 points**

### Sprint 2 (Core Features)
- User Authentication - Complete (2 pts)
- Note CRUD API (5 pts)
- Note List UI (3 pts)
- Lexical Editor Setup (3 pts)
**Total: 13 points**

### Sprint 3 (Editor & Sharing)
- Basic Formatting Toolbar (5 pts)
- Editor Save Integration (3 pts)
- Editor UI Polish (2 pts)
- Sharing API (5 pts)
**Total: 15 points**

### Sprint 4-5 (Real-time)
- Socket.io Setup (5 pts)
- Real-time Text Sync (8 pts)
- Presence Indicators (5 pts)
- Live Cursors (3 pts)
**Total: 21 points**

---

## 📝 Jira Field Mapping

When creating issues in Jira, use these mappings:

| Roadmap Field | Jira Field | Value |
|--------------|-----------|-------|
| Epic | Issue Type | Epic |
| Story | Issue Type | Story |
| Priority | Priority | Highest/High/Medium/Low |
| Story Points | Story Points | 1, 2, 3, 5, 8, 13, 21 |
| Labels | Labels | See label lists above |
| Acceptance Criteria | Description | Use checklist format |
| Dependencies | Links | Link to dependent stories |

---

*Last Updated: [Current Date]*
