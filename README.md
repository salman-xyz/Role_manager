# LifeInvader Role Manager

A clean, responsive, frontend-only Discord Role Management dashboard inspired by Dyno Bot's role management interface. Built for LifeInvader staff to visually select roles to add or remove and generate combined Dyno commands for manual execution.

## Features

- **Combined Command Generator**: Automatically generates Dyno commands in the exact format:
  `<@155149108183695360> role user USERNAME +ROLE_ID, -ROLE_ID`
- **Visual Role Selection**: Organized across all 11 LifeInvader role categories with `+` (Add) and `−` (Remove) toggles, instant command updates, and selection counters.
- **No Nested Scrollbars**: Responsive 3-column (desktop), 2-column (tablet), and 1-column (mobile) category grid using natural page scrolling.
- **Instant Role Search**: Filter by role name, Discord Role ID, or category name (`Ctrl + K` to focus, `Escape` to clear).
- **Role Directory**: Searchable table of all roles, categories, and Discord Role IDs with one-click ID copy and JSON export.

## Project Structure

- `index.html` — Semantic dashboard and Role Directory markup
- `styles.css` — Dark-themed responsive styling
- `roles.js` — Role categories, role names, Discord Role IDs, and bot configuration
- `script.js` — State management, command generation, search, and directory export logic

## Important Notice

This is a **frontend-only** application. It is not connected to the Discord API and does not directly modify Discord member roles; it generates Dyno commands for manual execution in Discord.
