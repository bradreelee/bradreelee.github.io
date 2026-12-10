---
title: Improving the onboarding funnel with metrics
description: How we used data to improve onboarding funnel metrics while recruiting Amoring's first users.
pubDate: 2026-12-09
tags: [metric-driven improvement, sign-up funnel, offline marketing]
project: amoring-v2-rebuild
---

<div class="tldr">

**TL;DR**

- Removing mandatory identity verification (PASS) from sign-up at offline events and switching to SMS sign-up raised sign-ups per offline marketing session from 12.5 to 31.9, but verification fell from 100% to 23.8%.
- A diagnosis showed the prize was tied to "sign-up complete", so people who got the prize had no reason to stay in the app.
- Moving to indoor bars and giving the prize only after verification raised verified users per offline marketing session from 7.6 to 22.4, about 3x.
- Retention and first messages did not move, and churn reasons exposed a density problem ("too few people nearby") that led us to rethink the strategy.

</div>

Amoring is a location-based dating app that connects people who are in the same place. By the nature of a dating app, matches only happen when there are enough users, so from September 2026 we partnered with a few bars and clubs in Itaewon to start gathering users. For convenience, I will call going out to Itaewon and recruiting users in person "offline marketing".

Offline marketing ran for about two and a half months, from the first event on September 2 to November 21, mostly on Fridays and Saturdays from 10 p.m. to around 2 a.m. For the first time I stepped out of the "developer" role I had at my desk and took the product I built onto the street. The experience made my heart race, and it also let me look coldly at the whole year of 2026 that I had poured into this. I am writing it down so that this valuable experience does not fade into a "those were the days" memory.

## How offline marketing worked

Amoring partnered with three places in Itaewon: [Hive](https://naver.me/FqW0gsWI), [Tiki Taka](https://naver.me/xNLZk2YA), and [Momo's Strange Adventure](https://naver.me/GWe21JHv). Hive is a club. It is too loud inside to promote the app to people, so we set up a booth in front of the club, promoted the app to people passing by, and encouraged them to sign up.

<figure>
  <img src="/images/blog/offline-signup-funnel-metrics/hive-booth.webp" alt="The Amoring booth in front of Hive in Itaewon. A lit sign with a QR code stands in the middle, a prize roulette wheel on the left, and a standing sign with a QR code on the right." loading="lazy" decoding="async" />
  <figcaption>The booth we set up in front of Hive.</figcaption>
</figure>

Tiki Taka and Momo's Strange Adventure are bars. Unlike Hive, people can talk inside, and they are seated.

## What we saw on the ground

I judged that a dating app in Korea has to keep minors out, so it must confirm that users are adults with identity verification at sign-up. I could not find a provision that directly requires identity verification for dating apps. However, under the [Youth Protection Act](https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%B2%AD%EC%86%8C%EB%85%84%EB%B3%B4%ED%98%B8%EB%B2%95), a service designated as harmful to youth needs adult verification, and random chat apps were in fact [designated as harmful to youth in 2020 and had to add an adult verification step](https://mobile.newsis.com/view/NISX20201210_0001266032). As someone who builds apps, I thought we should obviously follow this kind of rule, so while building features and testing the app, I never felt that putting identity verification into the onboarding flow was inconvenient.

But the reaction of people on the street was cold:

1. Most people walking by are not interested in our app.
2. Many people in Korea still have a negative reaction to dating apps.
3. Even if you manage to persuade them and give them a QR link to download the app, many leave because it is a hassle.
4. Even if you manage to get them to download it, the sign-up process is too cumbersome.
   - PASS, the standard identity verification in Korea, necessarily runs in a web view, so the UX is poor. Even the UX differs from vendor to vendor.
   - After verification, users have to upload a photo showing their face, and many drop off at this step.

## Facing reality with data

I cannot forget the eyes of people who looked at me like a pushy salesman when I handed out promo cards and tried to explain the app on the streets of Itaewon. But instead of being discouraged, I had to analyze reality coldly and find what to improve.

### First improvement

The first change I made to grow users in a single night of offline marketing was to take PASS verification out of onboarding and postpone it. It was a response to the inconvenience I saw users feel on the spot. Because minors who have not verified could get in, I strengthened harmful-content blocking to comply with youth protection rules.

Fortunately, it worked. Once the onboarding flow was simplified, the number of new sign-ups per offline marketing session went up:

| Sign-up method                | Sessions | Sign-ups | Sign-ups per session |
| ----------------------------- | -------- | -------- | -------------------- |
| PASS verification required    | 2        | 25       | 12.5                 |
| SMS sign-up (verify later)    | 7        | 223      | 31.9                 |

Sign-ups per session grew from 12.5 to 31.9, about 2.5x.

### Second improvement

The previous change did raise the absolute number of sign-ups, but it was too draining. Working offline from 10 p.m. to 2 a.m. also took a lot of physical energy.

Then I suddenly remembered the review events that are common at Korean restaurants. When I go to a restaurant and can get a drink through a review event, I always do it. It is a rather annoying process where you have to photograph and upload a receipt. When I wondered why I do it so eagerly, I concluded that a "guaranteed reward" works as the motivation.

<figure>
  <img src="/images/blog/offline-signup-funnel-metrics/review-event.webp" alt="A Naver receipt review event sign. It says to save the restaurant on Naver or tell the staff, then leave a receipt review with five stars to get a free drink." loading="lazy" decoding="async" />
  <figcaption>"There are this many steps, and people still take part this eagerly?"</figcaption>
</figure>

To test this hypothesis, the marketing method had to change. Until then, people who downloaded the app drew a prize, but they could get nothing, and the prizes were hangover remedies, snacks, or somewhat expensive liquor, with very low odds. To bring out more motivation from potential users, we partnered with bars and changed the method so that anyone who downloaded the app and signed up was guaranteed one glass of beer or soju.

After this change, there were days when sign-ups suddenly jumped. They were Saturday, November 7 and Saturday, November 21.

| Period                         | Sessions | Sign-ups | Sign-ups per session |
| ------------------------------ | -------- | -------- | -------------------- |
| Sessions up to November 6      | 12       | 324      | 27.0                 |
| November 7 and November 21     | 2        | 113      | 56.5                 |

Sign-ups per session grew from 27.0 to 56.5, about 2.1x. However, it is hard to say this improvement came entirely from the guaranteed prize. We also recognized the limits of street marketing in front of the Hive club and moved to bars, "where people sit down and can listen to us a bit more", and I think that had an effect too.

Besides this, I removed the download step by offering a PWA web app to lower the onboarding barrier, but testing was incomplete, so I could not prove the effect of that approach with numbers.

### Third improvement

The earlier improvements grew the number of sign-ups. But because of regulation, users who only sign up and do not verify their identity cannot use every feature of the app freely. Now I had to increase the number of users who completed verification.

The way I chose to raise the verification rate was again to raise motivation. In the existing method, completing sign-up was the minimum condition for one prize draw. Now, on top of that, users who also completed identity verification could join the prize draw once more. As a result, the verification rate went up as follows:

| Period                                | Sign-ups | Verified | Verification rate |
| ------------------------------------- | -------- | -------- | ----------------- |
| Before the verification reward        | 223      | 53       | 23.8%             |
| After the verification reward         | 277      | 179      | 64.6%             |

## Limits and what to improve

The metrics did improve with the data we collected and the methods described above, and that was clearly effective. However,

- This improvement did not really help with my goal as the person who built the app: making money.
- The sample may be too small to say the metrics truly improved.

Also,

- There are far too few active users compared with sign-ups. On days without offline marketing, daily active users average about 4.6 (the average over 70 days from September 2 to December 8, excluding marketing days and the day after). On marketing days the average was 37.7.
- With so few active users, very few use the core features of the app, "matching" and "chat". There were 625 sign-ups, but only 14 matches between real users (excluding matches with staff accounts), and only 33 users (5.3%) sent at least one message.
- There are far too many churned users compared with sign-ups, and the reason is very clear. 238 users left, 38% of all sign-ups. Of the 197 who gave a reason, 98 (50%) answered "I signed up for the event". Of the remaining 99, 45 (45%) cited "I can't get matches" (27) or "there are too few people" (18).

While I was busy building the service, I did not notice, but once I had room to look around, competing services were each solving the problems of existing dating apps in their own clever way.

- [Physical Inferno](https://www.physicalinferno.com/) starts as a web app to reduce the burden of downloading an app, and asks users to download the app only when they need its core features.
- [direct dating](https://www.instagram.com/trydirectdating/) goes further and provides its service through Instagram DMs without building its own client.

In contrast, Amoring copied the approach of [Tinder](https://tinder.com/), which has a bad reputation. On top of that, the core slogan of "location-based matching" brought a clear weakness: limited scalability.

## Closing

As described in the limits above, I concluded that Amoring's growth is blocked for clear reasons. To solve this, I decided to change the direction of the service fundamentally, and I am taking a break for now.

Even so, gathering users in person was a valuable experience.

- I could feel the inconvenience of the service I built.
- As an app developer, I came to think that an app may not be needed at all.
- I was inspired by people who solve problems in clever ways to claim their own share of the saturated dating app market.
- I learned that "if I build the app hard and work the streets hard, users will love our app" is a groundless formula for success. The biggest problem Amoring missed was <i>never even defining which discomfort people feel in the life cycle of a relationship, from meeting to marriage, that we would solve</i>.

I invested a year in Amoring. It is not a short time, and not a small opportunity cost. When I started, I told myself "I must learn something", and since I am now able to write out my own experience like this, I think it was not a wasted year.
