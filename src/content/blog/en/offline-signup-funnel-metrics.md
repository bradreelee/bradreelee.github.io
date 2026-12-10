---
title: Improving the onboarding funnel with metrics
description: How we used data to improve onboarding funnel metrics while recruiting Amoring's first users.
pubDate: 2026-12-09
tags: [metric-driven improvement, sign-up funnel, offline marketing]
project: amoring-v2-rebuild
---

<div class="tldr">

**TL;DR**

- Replacing mandatory identity verification (PASS) with SMS sign-up at offline events raised sign-ups per night from 12.5 to 31.9, but verification fell from 100% to 23.8%.
- A diagnosis showed the prize was tied to "sign-up complete", so people who got the prize had no reason to stay.
- Moving to indoor bars and giving the prize only after verification raised verified users per event night from 7.6 to 22.4, about 3x.
- Retention and first messages did not move, and churn reasons exposed a density problem ("too few people nearby") that led to a strategy review.

</div>

Amoring is a dating app that matches people in the same place. By the nature of a dating app, matches only happen when there are enough users, so from September 2026 we partnered with a few bars and clubs in Itaewon to start gathering users.

This post records what we changed in that funnel, what improved, and what did not, based on the metrics.

## How we measured

All comparison numbers come from the production admin API, queried on December 9, 2026.

- **Sign-up**: real accounts, excluding review, internal, and linked accounts. Dates use a business day that starts at 6 a.m. KST.
- **Verified**: sign-ups who currently have identity verification completed.
- **Event night**: only Friday and Saturday nights with 10 or more sign-ups.

Before setting these rules, we fixed the measuring tools. In mid-September we built four marketing metric pages in the admin, and on September 26 we fixed a bug where account unlinking was counted as churn. Because of it, September 25 showed 6 churned accounts when only 2 had actually left.

## Step 1: a lower barrier broke verification

At the first two events (September 2 and 18), sign-up required PASS verification. Verification was 100%, but only 12.5 people signed up per night.

To grow sign-ups, from September 25 we moved to the street and allowed sign-up with SMS only. Sign-ups grew, but most new users never verified.

| Stage | Event nights | Sign-ups | Per night | Verified | Verified per night |
| --- | --- | --- | --- | --- | --- |
| ① PASS required | 2 | 25 | 12.5 | 100% (25/25) | 12.5 |
| ② Street · SMS | 7 | 223 | 31.9 | 23.8% (53/223) | 7.6 |

Sign-ups grew 2.5x, yet verified users, the ones who can actually match, dropped from 12.5 to 7.6 per night.

## Step 2: diagnosis - the reward was tied to sign-up

We queried the production database read-only and wrote two diagnosis reports (September 27 and October 3).

On the weekend of September 25-26, 60 people signed up and 9 (15%) verified. Only 3 of 40 women verified. 9 of 60 deleted their account within 5 minutes, and the median time from sign-up to deletion was 2.4 minutes, compared with 278 minutes on September 18-19 when PASS was required.

The October 2 event looked the same: 22 sign-ups, 3 verified (14%), and none of the 13 like notifications sent to unverified users were read.

The key clue was churn reasons. We added a churn reason screen in the first week of the diagnosis. All 6 people who left after the October 2 event gave a reason, and 3 of them said they "signed up for the event".

The conclusion: the prize was given for "sign-up complete", so people who got it had no reason to stay or verify. We proposed making the prize draw conditional on completed verification.

We also fixed the product during the diagnosis.

- **Churn reason collection**: deletions with a reason went from 0 to 6 of 6 at the October 2 event. This data later drove both the diagnosis and the strategy review.
- **Push permission timing**: we moved the push permission prompt to the onboarding completion screen. Push token registration moved in the right direction, but the before and after denominators differ, so we do not quote an exact number.

## Step 3: the fix - verify to get the prize

From October 23 we moved the events to indoor bars and gave the prize only after verification. The app's sign-up flow did not change; the change was in how the events were run.

| Stage | Event nights | Sign-ups | Per night | Verified | Verified per night |
| --- | --- | --- | --- | --- | --- |
| ② Street · SMS | 7 | 223 | 31.9 | 23.8% (53/223) | 7.6 |
| ③ Indoor bar · verify for prize | 8 | 277 | 34.6 | 64.6% (179/277) | 22.4 |

Sign-ups held steady while verification rose from 23.8% to 64.6%, and verified users per event night went from 7.6 to 22.4, about 3x. Over the whole period, sign-ups were similar (308 for September 1 - October 21, 312 for October 22 - December 8), but verified users grew from 110 (36%) to 192 (62%).

## What did not improve

Verified users grew, but the metrics after verification did not move.

| Metric | ② Street · SMS | ③ Indoor · verify for prize |
| --- | --- | --- |
| Return in the week after sign-up | 14.1% (36/256) | 11.8% (36/305) |
| First message | 4.5% | 3.6% |
| Churn reason "signed up for the event" | 46% (31/67) | 52% (67/130) |

Moving the prize to verification got people to verify, but they still had no reason to keep using the app. The reward moved one step down the funnel; the app itself did not become more valuable.

## The next problem: density

On November 28 we pulled the cumulative data since launch.

- Of 628 sign-ups, 306 (49%) verified and 35 (5.6%) sent at least one message.
- 245 (39%) deleted their account, 91 of them within 10 minutes of signing up.
- Of 196 churn reasons, 97 (about 50%) were "signed up for the event". Among the rest, 44% were "no matches" or "too few people".

Location-based matching needs density: enough users in the same place. Growing sign-ups with prizes did not create it. So we proposed changing the success metric to "applicants who joined without a prize" and building density first through small, curated meetups.

## Limits of this analysis

- The sample is very small. There have been 628 sign-ups since launch, and the stages compared here had only 25, 223, and 277 sign-ups. We did not test whether the differences are statistically significant; the numbers only show direction.
- One event night's cohort is a few dozen people, so every rate is shown with its fraction.
- Venue, weekday, season, and staffing all changed between ② and ③. The rise in verification cannot be attributed to the prize condition alone.
- Verification counts reflect status at query time. Cohort ③ still has time to verify, so its number may rise slightly.
- Sign-up source was mostly unrecorded, so we could not compare venues.

## Takeaway

What I kept from this was less the 3x number than the habit of following metrics one step at a time. When sign-ups grew, I checked verification. When verification fell, I checked time to churn and churn reasons. When verification recovered, I still checked retention and messages. Because those last metrics did not move, I could see that the problem was not one step of the funnel but the condition the service depends on: density.
