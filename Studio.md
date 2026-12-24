# Inside StratOS

Imagine you run a clinic. You tell an AI, “Patients hate typing everything again when a slot disappears. Can you fix that?”

It might make a beautiful booking form. Tomorrow you ask another chat to improve the mobile version. Will it remember what must happen when two patients choose the last appointment together? Will it know which details can safely be kept, who makes that decision and what to test before anyone uses it?

**StratOS is how Beloved organises this work across conversations.** It brings together standing instructions, project decisions, specialist roles, reusable skills and examples. A person still decides which problem deserves attention and whether the result is good enough to use.

## What should the next conversation remember?

A project can keep standing instructions in a file such as AGENTS.md. [Antigravity supports AGENTS.md and GEMINI.md as workspace rules](https://antigravity.google/docs/learn/prompting/). These files give compatible assistants recurring context. Pasting a GitHub link into an ordinary chat does not guarantee that the assistant loads those rules.

Here is a fictional example of what a clinic might put in its own file.

> Before changing booking, read the rule for competing requests. Use fictional patients in tests. Show what both people see. Stop before sending real appointment messages.

A separate decision note would explain why the clinic adopted that rule, who approved it and what could change it. Without a reliable record, a new assistant may focus on the screen in front of it or ask the owner to repeat the brief. Stale instructions can carry a bad decision forward too. A person needs to update them, and the booking system itself must prevent double bookings.

## Thinking past the first consequence

Suppose the clinic proposes holding every selected slot for ten minutes.

**First effect.** A patient filling in the form has time to finish.

**Second effect.** Other people may see a full calendar while unfinished bookings occupy appointments. Staff start getting calls about slots that open up again ten minutes later.

**What might change the decision?** Compare a shorter hold with offering the next available slot while keeping permitted entries. Count completed appointments, calls, abandoned holds and duplicate bookings. If a shorter hold disadvantages people who need more time, reconsider. A stopwatch alone cannot pick the winner.

This illustrates the Deep Think skill. It asks what else changes, who absorbs the work, what the strongest alternative is and which observation would reverse the recommendation.

## Five different jobs inside one decision

| Specialist role | Question for the clinic | Useful output |
|---|---|---|
| Product strategy lead | Are we losing patients because slots vanish or because the form is long? | A comparison to test |
| Design director | What does the second patient see? | A recovery screen with a new time |
| Systems architect | Which record settles the last slot? | One authoritative booking rule |
| Staff engineer | What if a slow connection sends the request twice? | A retry that creates one booking |
| Assurance and quality lead | Can we reproduce a conflict and verify both results? | A test of both patients’ screens and the record |

These custom agent definitions describe responsibilities that can be assigned separately. The person directing the work can ask for an independent challenge or keep a simple change with one owner. Five definitions do not prove five people or agents worked on any particular task.

## What a skill does, and what a reference adds

A role says who is responsible. A skill gives them a repeatable way to do a job. A reference helps them check a particular detail. These original examples illustrate the topics without distributing the studio’s private instructions.

| When the owner says… | A skill could help by… | A useful reference question |
|---|---|---|
| “I have an idea.” | Project inception turns the idea into a small test. | What does the customer already do instead? |
| “Find out what works.” | Deep research separates claims from evidence. | Did two articles use the same underlying source? |
| “Make this easier.” | Experience design follows the person past the first click. | Where can someone recover without starting over? |
| “Show me what changed.” | Research visuals and motion make a comparison readable. | Are both views showing the same time and units? |
| “Build it.” | Ticket planning and engineering turn an approved choice into a behaviour. | What happens if the connection breaks halfway through? |
| “Can we launch?” | Review and release checks examine evidence and recovery. | Who can stop the rollout if it fails? |
| “Should I spend more?” | Growth measurement follows orders through cancellations. | How many people actually received what they paid for? |

The [December 2026 studio record](studio/StratOS.json) describes 21 work guides, 58 supporting materials, two attribution files and five specialist role definitions. It groups the work across research, project delivery, design, film, software, quality, communication and growth. These resources help organise work. They cannot supply missing evidence, access to accounts or a guarantee of commercial success.

## A second example outside the clinic

A shop spends ₦90,000 on a promotion. It records 120 orders, 20 cancellations and 10 other refunds. The original dashboard says ₦750 per recorded order. The owner is considering spending more.

    120 recorded → 90 remaining → fulfilled count unknown
    ₦750 each    → ₦1,000 each → cost per fulfilment unknown

A reviewer checks for overlapping exclusions. The person planning the campaign asks for fulfilled orders and distinct new customers. Without those figures the shop cannot calculate acquisition cost per new customer. A human decides whether to wait or run a smaller experiment.

Both examples are fictional. One concrete connection to Refuel Run is the reported check that reversing the order of a refund and a cylinder return keeps the remaining obligation open. That local result is narrower than a live delivery. StratOS is separate from the venture. No transfer of the studio, staff or access rights is implied.
