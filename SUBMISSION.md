# Submission Steps

## 1. Apply changes to your existing repository

Keep your existing Git history. Extract the ZIP into a temporary folder, then copy the project files into your **existing** The-Neighbour repository. Do not replace its .git directory.

The ZIP does not include your GitHub history, credentials or deployment configuration. Review the diff in VS Code or with `git diff`.

Use real issue references in commits. The prior issue list included these tasks:

| Existing issue | Change |
|---|---|
| #1, #2, #4 | Previously fixed in the uploaded ZIP; retained and verified in the updated code |
| #3 | Responsive layout and viewport |
| #5, #6 | Correct date ordering and remove past events |
| #7 | Full events cannot be booked |
| #8, #9, #10 | RSVP validation and prevention of form reload |
| #11 | Designed loading, empty and error states for data-dependent sections |
| #15 | Approved Favourite Events feature |

Check the actual GitHub issue numbers/labels before committing. Do not create redundant new issues for fixes already tracked. The accessibility and security work is required by the assignment; include it in the related task documentation.

The final files combine related fixes. For an issue-by-issue workflow, review hunks using `git add -p`, group related changes, and commit/test each group. Example commit messages (use only the applicable issue numbers):

- `Fix event loading, retry and empty states (Fixes #11)`
- `Prevent invalid, full and reloading RSVP submissions (Fixes #7, Fixes #8, Fixes #9, Fixes #10)`
- `Correct event date filtering and sorting (Fixes #5, Fixes #6)`
- `Improve accessible mobile layout (Fixes #3)`
- `Add Favourite Events with local storage (Fixes #15)`
- `Document audit, tests, decisions and reflection`

The instructor requires real commits that reference issues, not an invented history. The ZIP itself cannot close issues.

## 2. Finish documentation and test

- Confirm the original Lighthouse scores were measured in Mobile mode; the four previous values are preserved from the original README.
- Review the development check results and complete the manual browser checks in TESTING.md.
- Review AUDIT.md, attach your original screenshots and confirm severity/evidence where you have actual evidence.
- Personalize REFLECTION.md, including the AI assistance disclosure. Read all of the code before presenting.

## 3. Deploy using GitHub Pages

In your repository:

1. Open Settings > Pages.
2. Select Deploy from a branch, your main branch, and the root folder. Save.
3. Once deployment is complete, open the generated HTTPS site. If needed, enable Enforce HTTPS.
4. Add the verified live URL to the repository About section and README.
5. Run Lighthouse again using the final HTTPS site in Mobile mode. Enter the actual final scores in README and describe the measured difference.

Alternatively, deploy the root folder on Vercel or Netlify.

## 4. Tag the final commit only when ready

After completing and committing the changes above:

```bash
git status
git push origin main
git tag final
git push origin final
```

Check the final tag points to the intended commit and the deployed site works. Replace main with your actual branch if different. If a final tag already exists, do not overwrite it without verifying your instructor's instructions.

## 5. Presentation

See PRESENTATION.md. The presentation is six minutes, followed by two minutes of questions. Practise the live change rather than memorizing code.
