"""Generate the optional submission PDF. Requires reportlab."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak

root = Path(__file__).resolve().parents[1]
output = root / "docs" / "codex-evidence-pack.pdf"
ink = colors.HexColor("#203534")
green = colors.HexColor("#216858")
styles = {
    "title": ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=26, leading=32, textColor=ink, spaceAfter=14),
    "head": ParagraphStyle("head", fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=green, spaceBefore=9, spaceAfter=5),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=11, leading=15, textColor=ink, spaceAfter=7),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9, leading=13, textColor=green, spaceAfter=10),
}
story = []
def add(kind, text):
    story.append(Paragraph(text, styles[kind]))

def footer(canvas, doc):
    canvas.setStrokeColor(green)
    canvas.line(48, 40, A4[0] - 48, 40)
    canvas.setFont("Helvetica", 9)
    canvas.setFillColor(green)
    canvas.drawString(48, 26, "FollowUp Desk | Codex Evidence Pack")
    canvas.drawRightString(A4[0] - 48, 26, str(doc.page))

add("small", "BUILD WITH CODEX / ONE-MONTH CHALLENGE")
add("title", "FollowUp Desk")
add("body", "A local workspace for commitments that get lost in messages and meetings. The project tracks contacts, due dates, priorities and next steps.")
add("head", "1 / Understand")
add("body", "The workshop asked for a solo project across eight lifecycle stages. The chosen problem was missed follow-ups. The primary user is an individual tracking commitments.")
add("head", "2 / Plan")
add("body", "Scope the first release to creating, editing, completing, searching and filtering follow-ups. Defer accounts, cloud synchronization and external reminders.")
add("head", "3 / Build")
add("body", "Codex used file patches to implement the Node HTTP server, JSON persistence, task validation and responsive browser UI. The main files are server.js, lib/tasks.js and public/.")
add("head", "4 / Test")
add("body", "Built-in node:test tests cover date validation, immutable identity, filters and the HTTP API. The first check hit a sandbox loopback restriction. The permitted retry passed 4 of 4 tests.")
story.append(PageBreak())
add("small", "LIFECYCLE / CONTINUED")
add("title", "Review to release")
add("head", "5 / Review")
add("body", "Reviewed input validation, local date handling and single-process storage. Browser verification created and completed a sample follow-up and confirmed updated counts. The temporary preview server was stopped.")
add("head", "6 / Document")
add("body", "README.md explains setup and architecture. AGENTS.md records contributor conventions. docs/evidence-pack.md records lifecycle work, verification and limitations.")
add("head", "7 / Ship")
add("body", "Published the public repository and v1.0.0 release. The release notes link to the runnable ZIP. Extract it and run node server.js using Node.js 20 or newer.")
add("body", "Repository: github.com/Revanth-32/followup-desk-codex<br/>Release: github.com/Revanth-32/followup-desk-codex/releases/tag/v1.0.0")
add("head", "8 / Automate")
add("body", "GitHub Actions runs npm run check on Node 20 and 22 for pushes and pull requests. The PowerShell release script packages the source, tests and documentation into a ZIP.")
story.append(PageBreak())
add("small", "SESSION / CAPABILITIES AND LIMITS")
add("title", "Evidence record")
add("head", "Observed session sequence")
add("body", "The user requested the one-month challenge and shared the GeeksforGeeks challenge page. Codex read the workshop and submission guidance, selected the follow-up problem, implemented the app, ran checks, packaged a release, verified the UI, committed the project and published it on GitHub.")
add("head", "Capabilities and model")
add("body", "File inspection and patch editing supported implementation. Shell commands ran tests, packaging and Git operations. Browser interaction verified the interface and published the repository and release. The session identifies Codex based on GPT-6. The exact reasoning-effort setting was not exposed.")
add("body", "The same session handled all stages. No separate model comparison or effort change was recorded. Complete per-turn timestamps, token usage and full chat exports were unavailable; these values are not estimated.")
add("head", "Verification")
add("body", "npm run check: 4 passed, 0 failed after local loopback access was permitted. Browser preview: create and complete succeeded. npm run release produced the runnable ZIP. GitHub release v1.0.0 was verified as published.")
add("head", "Limits")
add("body", "The app is local and single-user. JSON storage is intended for one server process. Cloud sync, accounts and automatic reminders are outside the release.")
SimpleDocTemplate(str(output), pagesize=A4, leftMargin=48, rightMargin=48,
                  topMargin=48, bottomMargin=56, title="FollowUp Desk - Codex Evidence Pack").build(
    story, onFirstPage=footer, onLaterPages=footer)
print(output)
