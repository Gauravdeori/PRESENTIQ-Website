# Setting up EmailJS for demo and pilot requests

The form on `/pilot` sends every request to the team by email through [EmailJS](https://www.emailjs.com). The site calls EmailJS from the server, not the browser, so:

- the private key stays secret
- spam checks (honeypot, rate limit, validation) run before anything is sent
- requests work the same on any host

Requests are also saved to `.data/leads.ndjson` where the disk is writable, so nothing is lost while email isn't set up.

## 1. Connect the inbox

1. Sign up at emailjs.com.
2. **Email Services → Add New Service.** Connect the mailbox that will send the emails, for example the Google Workspace or Zoho account behind `support@presentiq.in`.
3. Copy the **Service ID** into `EMAILJS_SERVICE_ID`.

## 2. Template for the team (support@presentiq.in)

**Email Templates → Create New Template**, then fill in:

| Field     | Value                  |
| --------- | ---------------------- |
| To Email  | `support@presentiq.in` |
| From Name | `Present IQ website`   |
| Reply To  | `{{reply_to}}`         |
| Subject   | `{{subject}}`          |

For the content, switch the editor to **Code** (`<>`) and paste exactly this line:

```
{{{html_body}}}
```

The site builds the whole email (logo, preferred demo time, the visitor's details, a "Reply to …" button) and EmailJS just delivers it. The triple braces matter: with two, the HTML shows up as text. Everything the visitor typed is escaped by the site before it goes into the HTML.

Copy the **Template ID** into `EMAILJS_TEMPLATE_ID`. Hitting reply in the inbox answers the visitor directly.

## 3. Optional: confirmation for the visitor

Create a second template:

| Field     | Value                      |
| --------- | -------------------------- |
| To Email  | `{{from_email}}`           |
| From Name | `Present IQ`               |
| Reply To  | `support@presentiq.in`     |
| Subject   | `{{confirmation_heading}}` |

Content, in the **Code** editor:

```
{{{confirm_html}}}
```

Copy its ID into `EMAILJS_CONFIRM_TEMPLATE_ID`. Leave it empty to skip confirmations.

**The logo in emails** loads from `NEXT_PUBLIC_SITE_URL/brand/logo-email.png`, so it only appears once the site runs on its real `https://` domain. Before that, the emails show "Present IQ" as text.

## 4. Keys and the one setting that's easy to miss

1. **Account → API Keys:** copy the Public Key into `EMAILJS_PUBLIC_KEY` and the Private Key into `EMAILJS_PRIVATE_KEY`.
2. **Account → Security:** turn on **"Allow EmailJS API for non-browser applications"**. Without it, EmailJS rejects requests sent from the server (error 403).
3. Put the values in `.env` (local) or your host's environment settings, then restart the site.

## All template variables

`html_body` (the team email), `confirm_html` (the visitor email), `to_email` (support@presentiq.in unless `LEADS_TO_EMAIL` is set), `subject`, `request_type`, `preferred_time` (demos only, empty otherwise), `from_name`, `first_name`, `from_email`, `reply_to`, `role`, `institution`, `location`, `students`, `phone`, `message`, `summary` (everything as plain text), `received_at`, `confirmation_heading`, `confirmation_body`, `support_email`.

## Checking it works

Send a request from `/pilot?intent=demo`. The server log prints `[leads] Demo request from … — saved: true, emailed to support@presentiq.in: true`, and the email arrives in that inbox. If `emailed` is false with an `EmailJS 4xx` message, the message says which setting is wrong.
