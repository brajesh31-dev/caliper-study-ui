# Troubleshooting Caliper Study

| Symptom | Check | Expected next step |
| --- | --- | --- |
| Blank or undefined custom element | Was the module served over HTTP and imported before relying on it? | Open the JS path in DevTools; confirm a JavaScript MIME type and use the correct entry for the tag |
| Demo works locally but 404s on Pages | Is the link relative to the repository path? | Check the static allowlist and exact upper/lowercase path in `dist` |
| Two dimensions appear to compare incorrectly | Was tolerance inclusive; is the status rounded separately? | Try `24.050` and `24.051` against nominal `24`, tolerance `.05` |
| List fails to parse | Are commas separating individual readings, and is the count supported? | Use a decimal point for a fraction and remove blank trailing entries |
| Extended result does not change | Did you record a valid draft? | Review the visible draft, then activate Record Result; reset alone does not replace a record |
| Register won't accept a second label | Does it match an existing label ignoring case? | Edit the original or choose a genuinely distinct fictional name |
| Register data vanished on reload | Is durable host storage expected? | The component intentionally keeps only page-instance state |
| Nothing animates but math works | Is reduced motion enabled? | This is expected; inspect the text result before diagnosing visual timing |
| Package is not visible or npm returns 404 | Is the owner scope mapped to GitHub Packages and authenticated? | Use the [install guide](../INSTALL.md), never paste a token into an issue |

When you report, identify the channel and the revision if known. If the latest Pages build may be stale, read its `version.json` and compare it with the Actions deployment. For calculations collect only fictional exact inputs, not screenshots containing a real part name. See [Support](../SUPPORT.md) for issue paths.
