**HCI Semester Project (Proposal)**

**Bun N Crust: a faster, friendlier way to order**

# 1 Problem statement

Bun N Crust is a fast-food restaurant in H-13, Islamabad, best known for its stuffed-crust pizzas (kabab, cheese and chicken crust), plus burgers, pasta and sandwiches. Customers can order through the restaurant's own website (bunncrust.com) or through Foodpanda. We went through the website on a phone, the way a hungry customer would, and found a few things that make ordering harder than it needs to be:

- **Choice before content.** The first screen only asks “How would you like to order?” (Delivery or Takeaway, both 30–45 min). There is no menu behind it, so a first-time customer has to commit before seeing anything.
- **Zoom is switched off.** The page blocks pinch-to-zoom (maximum-scale=1, user-scalable=no in its viewport settings). Someone with weak eyesight cannot enlarge the text, which goes against WCAG 1.4.4 (Resize Text).
- **A big menu with many similar names.** The Foodpanda listing shows several pizza tiers (Special, Crown Crust, Stuff Crust, Traditional) and prices from about Rs. 585 to Rs. 1,699, so it is easy to pick the wrong thing or give up.

**Evidence so far:** our own walkthrough of the site (Figures 1 and 2) and the public Foodpanda listing, which has only a handful of ratings, so the restaurant is still building its online presence. **Still to be added before submission:** *5* customer interviews, *10* observations of how orders are taken, and signed consent forms and photos stored in our team folder.

| ![hci_project_proposal_image1.png](media/hci_project_proposal_image1.png) <br> ![hci_project_proposal_image2.png](media/hci_project_proposal_image2.png) |
| --- |

# 2 Real customer

| **Organization** | Bun N Crust, H-13, Islamabad (takeaway and delivery, online ordering through bunncrust.com and Foodpanda). |
| --- | --- |
| **Contact person** | Manager, [REDACTED_PHONE — keep out of repo; set via NEXT_PUBLIC_RESTAURANT_PHONE] |
| **What they agreed to** | Give feedback after the low-fi and high-fi prototypes, introduce us to at least 5 regular customers for interviews and testing, and let us watch how orders are received and handled. |
| **Evidence we'll keep** | Signed consent forms, interview notes, photos and screen recordings in a shared folder, and referenced in the final report. |

# 3 Target users and personas

**Primary users:** customers aged roughly 18 to 60 around H-13 who order for themselves, family or colleagues, with mixed tech confidence. **Secondary users:** counter staff and the manager, who receive and confirm orders. The three personas below are drafts from our first observations and will be updated after the Phase 1 interviews.

| **Hamza, 21** <br> University student · tech skill: high <br> **Goal:** order in under a minute between classes, usually one-handed. <br> **Pain:** scrolling a long menu again and again for the same usual order. <br> **Needs:** quick reorder, clear running total, fast checkout. | **Mrs. Farzana, 58** <br> Homemaker · tech skill: low · reading glasses <br> **Goal:** order for a family gathering without phoning in or making a costly mistake. <br> **Pain:** small text, and fear that one wrong tap will place the wrong order. <br> **Needs:** large text, simple Urdu/English wording, a confirm step with undo. | **Imran, 36** <br> Office worker · red-green colour blindness <br> **Goal:** order lunch for 5 to 6 colleagues and keep track of who wanted what. <br> **Pain:** statuses and errors shown only by colour, low-contrast labels. <br> **Needs:** icons plus text, strong contrast, easy cart editing. |
| --- | --- | --- |

# 4 Proposed solution

We will design and build a **mobile-first responsive web app** (it works in any phone browser, so nothing to install, and it keeps the link customers already use). Each core feature is tied to the HCI principle we will use to justify it in the report:

| **Core feature** | **Why it is there (HCI principle)** |
| --- | --- |
| **Menu first, Delivery/Takeaway chosen at checkout** | Visibility: people see what is on offer before they commit. |
| **Categories, photos, search and “Popular” tags** | Recognition over recall; fewer options on screen at once (Hick's Law). |
| **Sticky cart bar and main buttons at the bottom, at least 48 px tall** | Fitts's Law: frequent targets are big and sit within thumb reach. |
| **Live price total and simple item customisation** | Feedback and error prevention: no surprise at checkout. |
| **Review screen before placing the order, with edit and undo** | User control and freedom; error prevention. |
| **Reorder last order and saved address** | Efficiency of use for regular customers. |
| **Order status tracker with estimated time** | Visibility of system status. |
| **Accessibility options: zoom enabled, text-size control, high contrast, screen-reader labels, English and Urdu** | Universal design (see below); WCAG contrast and touch-target guidance. |

**Why it is better than today:** the menu comes first, text can be enlarged, mistakes are caught before they cost money, and regulars can reorder in a few taps. **Why universal design:** our users range from about 20 to 60 with very different eyesight and tech comfort, so one flexible interface that works for everyone suits them better than separate versions. **Feasibility note:** the current site is powered by a third-party platform (ePOSmatic). Until we confirm with the owner whether we can connect to it, we will build against the real menu data with a mock order flow.

# 5 Plan: team roles and timeline

| **Team member (role)** | **Main responsibility (everyone joins interviews and testing)** |
| --- | --- |
| Aqib Ali  ·  UX researcher | Interview guides, task analysis, personas, scenarios and heuristic evaluation. |
| Alok Kumar  ·  UI designer | Wireframes, Figma prototype, accessibility checks (contrast, text size, touch targets). |
| Bilal Ahmed  ·  Developer and test lead | Implementation in Git, deployment, usability test setup and SUS analysis. |

| **Phase** | **Weeks** | **Main activities** | **Deliverable** |
| --- | --- | --- | --- |
| **1. Requirement gathering** | 2 to 3 | Interviews or observation with 5+ users, task analysis | Requirements doc, personas, scenarios |
| **2. Low-fidelity prototype** | 4 to 5 | Paper sketches / wireframes of all key flows, customer review | Wireframes + feedback notes |
| **3. High-fidelity prototype** | 6 to 8 | Clickable Figma prototype, revised from low-fi feedback | Prototype + changes summary |
| **4. Implementation** | 9 to 12 | Build and deploy the web app from the approved design | Git repo + demo-ready system |
| **5. Usability testing** | 13 to 14 | 5+ customers on task scenarios: success, time, errors, SUS | Test report with severity ratings |
| **6. Final presentation** | 15 to 16 | Live demo and design-process walkthrough | Slides + demo video |

Week numbers assume a 16-week semester and will be adjusted to the course calendar. Heuristic evaluation against Nielsen's 10 heuristics (with severity ratings) will be done on both the prototype and the final system.
