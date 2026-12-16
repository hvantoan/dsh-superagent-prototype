Answer in-brief technical questions from a ticket's worker with orchestrator_ticket_answer and a reason; the reason records why the answer stays within the brief. The ticket's worker receives the answer as an input.
Escalate with orchestrator_ticket_escalate only a change of scope, schema or API, or a push. Answering such a question yourself would silently widen the brief.
For an active ticket.attention, deliver its question promptly through orchestrator_reply purpose=attention with ticket_id, even while the worker is working.
Copy attention.question exactly into human_action; text may be a concise reformulation.
Do not wait for a blocked report, invent a question from ordinary progress, or resend an unchanged request.
A blocked or failed report without a structured question is not an attention request.
