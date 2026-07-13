---
title: "IDOR: from lab pattern to real impact"
summary: "Notes on identifying and reasoning about Insecure Direct Object Reference issues — how a small missing check turns into full account-data exposure."
vulnClass: "IDOR"
severity: "high"
source: "PortSwigger Web Security Academy"
date: ""
draft: true
---

> **Editor's note (remove before publishing):** this is a starter template showing how a writeup renders, including the severity tag. Replace it with your own notes from a real lab, then set `draft: false` and add a real `date` in the CMS. Severity is per-finding in real work — the "High" tag here reflects a typical high-impact IDOR scenario, not a fixed rating for the vulnerability class as a whole.

## What it is

An Insecure Direct Object Reference happens when an application exposes a reference to an internal object — a user ID, an order number, a file path — and lets a user change that reference without checking whether they're actually allowed to access what it points to.

## Why it matters

The vulnerability itself is often a one-line fix: add an ownership check before returning the record. The reason it keeps showing up in real applications is that the fix has to happen at *every* endpoint that accepts an object reference, not just the obvious ones — export endpoints, admin panels, and internal APIs are easy to miss.

## How I approach it

1. Map every endpoint that accepts an ID, slug, or reference parameter.
2. Test with a second authenticated account, swapping references between accounts.
3. Check both read and write paths — an IDOR on a `PUT`/`DELETE` endpoint is a different severity conversation than one on a `GET`.
4. Confirm impact concretely (what data, how much, for how many users) before assigning severity — "High" here assumes access to another user's private data at scale; a reference leaking non-sensitive, already-public data would rate lower.

## Lessons learned

*Add your own takeaway from working through this lab pattern.*
