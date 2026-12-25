---
title: A Safer Way to Reset Your Password
shortTitle: Forgot Password Flow
summary: The forgot password flow for Online Soccer Manager on web. Players could choose a new password themselves, instead of getting one by email. The flow is no longer online, because OSM stopped using passwords.
cardSummary: A shorter and safer forgot password flow for OSM on web, now replaced by login without a password.
cover: /images/projects/forgotpassword-cover.jpg
groups: [OSM]
order: 6.7
featured: false
role: UX Design
duration: August 2022
tools: Google Drawings
team: Developers and product team
tags: [UX Design, User Flow, Wireframes, Security]
ribbons: [No Longer Live]
ribbonColor: blue
---

## The problem

**If you forgot your password in OSM, you got a new one by email.** That wasn't safe, and it was a lot of work.

I wrote down every step of the old flow. It took ten steps to get back into the game: you waited for two emails, copied a password you didn't choose, and pasted it into the login page. After that, you still had to change it yourself.

## The new flow

**You get one link, and you choose your new password yourself.** The email no longer has a password in it.

<div class="flow">
<div><b>1</b><strong>Ask</strong><span>Fill in your email or manager name.</span></div>
<div><b>2</b><strong>Check</strong><span>See that you should look in your inbox.</span></div>
<div><b>3</b><strong>Open</strong><span>Click the button in the email.</span></div>
<div><b>4</b><strong>Choose</strong><span>Make a new password.</span></div>
<div><b>5</b><strong>Log in</strong><span>Use your new password.</span></div>
</div>

These are my wireframes, made on top of screenshots of the website. The text is partly in Dutch, because I made them for our own team.

<div class="posters" style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr))">
<img src="/images/projects/forgotpassword-ask.jpg" alt="Step 1: a form that asks for your email or manager name, with a link to the help centre below it" loading="lazy">
<img src="/images/projects/forgotpassword-sent.jpg" alt="Step 2: a big envelope icon and a text that explains you get an email if your address is linked to an account" loading="lazy">
<img src="/images/projects/forgotpassword-mail.jpg" alt="Step 3: the email in OSM style, with a green button to make a new password" loading="lazy">
<img src="/images/projects/forgotpassword-new.jpg" alt="Step 4: a form for the new password, with a strength meter and a list of rules that get a green check" loading="lazy">
<img src="/images/projects/forgotpassword-done.jpg" alt="Step 5: a green check mark, the message that your password is reset, and a button to log in" loading="lazy">
<img src="/images/projects/forgotpassword-expired.jpg" alt="Extra screen: the link has expired, with a button to get a new email" loading="lazy">
</div>

## Safe, but still clear

1. **An envelope instead of a check mark.** The old flow used the same check mark twice. Now you see straight away that you have to open your email, and the check mark only comes when you are done.
2. **The same message for everyone.** The website doesn't tell you if an email address has an account, because that is private. So the text has to help you without saying it. If you don't get an email, you can go to the help centre.
3. **Rules you can see while you type.** Each rule gets a green check when your password meets it, and a meter shows how strong it is.
4. **A link that stops working.** For safety, the link only works for a short time. A developer asked what you see when you are too late, so I added a screen that helps you to get a new one.

## What happened next

**The new flow went live at the end of 2022.** Later, OSM stopped using passwords on web, so this flow doesn't exist anymore.

I also worked on that change. I designed the popups that asked players to add or check their email address, so they wouldn't lose their account.
