# What the form can establish

The lead read these passages from the rendered HTML on 15 December 2026. Block quotes are unmodified selections. Headings, context and conclusions are ours. Each publication carries its own Crown copyright and Open Government Licence notice. No photographs, third-party comments or personal records are included.

Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). The National Archives’ [licence guidance](https://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/uk-government-licensing-framework/open-government-licence/) under “Copyright notices and attribution statements” and the indexed licence text under “You are free to” and “You must” describe reuse with attribution. The direct licence page failed to render on this visit. The licence applies to the selected passages. It implies no endorsement of our reading.

## A check the service cannot complete

Department for Education, England, [Evidence of eligibility for free school meals (Annex B)](https://www.gov.uk/government/publications/free-school-meals-guidance-for-schools-and-local-authorities/evidence-of-eligibility-for-free-school-meals-annex-b), updated 7 October 2026, © Crown copyright 2026. “Self employed claimants”, opening sentence.

> A manual check will be required to determine eligibility for self-employed Universal Credit claimants.

The same section assigns evidence collection to schools and connects a positive determination to provision. “Alternative evidence” separately allows a parent to contest a digital result with equivalent paper evidence and then requires a manual check. A team looking only at appeals could miss a whole group whose determination already requires different evidence. Neither passage documents how reliably the handoff works.

## What can be replaced

Department for Education, England, [Providing free school meals to families with no recourse to public funds (NRPF)](https://www.gov.uk/government/publications/free-school-meals-guidance-for-schools-and-local-authorities/providing-free-school-meals-to-families-with-no-recourse-to-public-funds-nrpf), updated 7 October 2026, © Crown copyright 2026. “Providing an application form”, final paragraph.

> Use of the sample application form is not mandatory. You can create your own form if you prefer.

Read with “Confirming NRPF status”. Schools cannot use the new digital checker for these households because the benefits it looks for are absent. The guidance anticipates a signed declaration and other evidence, with scope to accept different ways of demonstrating status. Replacing the sample form therefore leaves a separate obligation to collect and consider information. This is non-statutory guidance for England. It provides no evidence about the outcome of an individual Welsh case.

## Where the observed interaction ends

Ed Horsford, Government Digital Service, [What we learned from getting our autocomplete tested for accessibility](https://accessibility.blog.gov.uk/2018/05/15/what-we-learned-from-getting-our-autocomplete-tested-for-accessibility/), 15 May 2018, © Crown copyright. “How the day went”, first Dragon test, sentence immediately after the account of the disappearing country.

> Later we found out this was because Dragon uses a special way to input the text, and autocomplete wasn’t expecting this.

The team observed dictated text appear and then disappear on continuation. Another tester's spoken selection command became literal input. The first explanation above does not identify a browser event or demonstrate the value received by a server. “What we did next” reports fixes and further testing without a paired comparison or accuracy rate. The evidence supports looking for a mismatch between visible text and the recorded choice, with the precise failure still to be measured in the implementation at hand.

## What a successful repeat establishes

GOV.UK Pay, [Take recurring payments](https://docs.payments.service.gov.uk/recurring_payments/), undated live documentation for the v1 payments interface, © Crown copyright, Open Government Licence v3.0 as indicated in the footer. Read the status and retry passages and “Use idempotency to avoid double-charging a user” on 15 December 2026. This selection starts partway through the paragraph after the key format. Its precondition is another recurring payment creation request with identical key **and** request body.

> within 24 hours of your original request, you’ll get a `200` successful response. Our API returns details of the original payment.

A repeated request under that condition retrieves a payment. Its processing can have a separate outcome. The same key with changed contents leads to a conflict response, while an invalid key is rejected as unprocessable. Neither response promises that an earlier valid request had no effect. The separate can_retry field on a known failed payment concerns making another attempt against the agreement. It cannot resolve a missing reply when the payment status itself is unknown. This passage leaves behavior beyond the stated window open and cannot extend another provider’s guarantee.

## When an independent opinion can bind the original decision maker

Post Office Horizon IT Inquiry, [Report, Volume 1, HC 1119](https://www.postofficehorizoninquiry.org.uk/sites/default/files/2025-07/Post%20Office%20Horizon%20IT%20Inquiry%20Final%20Report%20Volume%201_0.pdf#page=151), ordered printed 8 July 2025, © Crown copyright 2025. The licence appears on PDF page 4. The lead read the front matter and paragraphs 6.167–6.175 on 15 December 2026. The link uses the Inquiry's copy with a filename ending in `1_0.pdf`. The alternative filename ending in `1.pdf` could not be opened on this check. Paragraph 6.173 begins with the following statement about the appeals process for the Horizon Shortfall Scheme.

> The Post Office will have no part to play in the delivery or administration of HSSA.

The preceding reasoning matters. The Chair saw an advantage in retaining experienced administration for a fixed payment. The Chair accepted criticism of how initial offers were assessed and considered that even independent advisory panels could share the same approach. The described appeal panel or reviewer, in contrast, could bind the claimant, the Post Office and the Department. Treat this as a distinction between administrative capability, advice and an enforceable outcome in the scheme described in 2025. It does not show that a complainant years earlier could invoke those powers, that all eligible people could reach an appeal, or that an appeal would have produced a different finding on identical records.
