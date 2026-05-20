#!/usr/bin/env node
/**
 * SessionStart hook for the Learn Yourself plugin.
 *
 * Loads the learner's saved profile (level, topics in progress, preferences)
 * and injects a short summary as session context. This gives the companion
 * cross-session memory so a learner doesn't restart from zero every time.
 *
 * Cross-platform (Node.js). Fails silently if no profile exists yet.
 */
const fs = require("fs");
const path = require("path");

function readProfile() {
  // Profile lives next to the plugin or in the user's home dir.
  const candidates = [
    path.join(process.env.CLAUDE_PLUGIN_ROOT || ".", ".learner-profile.json"),
    path.join(process.env.HOME || process.env.USERPROFILE || ".", ".learn-yourself", "profile.json"),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) {
        return JSON.parse(fs.readFileSync(file, "utf8"));
      }
    } catch (_) {
      /* ignore malformed profile */
    }
  }
  return null;
}

function buildContext(profile) {
  if (!profile) {
    return "Learn Yourself: no learner profile yet. Ask the learner their level and goal, then offer to save a profile.";
  }
  const parts = ["Learn Yourself — returning learner profile:"];
  if (profile.level) parts.push(`Level: ${profile.level}.`);
  if (Array.isArray(profile.inProgress) && profile.inProgress.length) {
    parts.push(`In progress: ${profile.inProgress.join(", ")}.`);
  }
  if (profile.preferences) parts.push(`Preferences: ${profile.preferences}.`);
  return parts.join(" ");
}

const context = buildContext(readProfile());
process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: context,
    },
  })
);
