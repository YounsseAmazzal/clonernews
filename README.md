# ClonerNews

A minimal, fast Hacker News reader built on the public HN API.  
Focuses on clean UI, progressive loading, and live updates without overloading the API.

## Features
- Stories, Jobs, and Polls support
- Newest → oldest ordering
- Progressive loading (scroll / load more)
- Comment threads per post
- Live data updates (refresh ≥ every 5s)
- API-friendly caching and request deduplication

## Data Source
- Hacker News API  
  `/v0/item/<id>.json`  
  Official HN feeds (top, new, jobs, etc.)

## Core Requirements
- Do **not** load all posts at once
- Cache fetched IDs and items
- Handle loading, empty, and error states
- Throttle/debounce user and scroll events
- Merge live updates without losing scroll position

## UI Notes
- Simple, readable layout
- Post type badges (Story / Job / Poll)
- Collapsible comments
- Clear live-update indicator

## Goal
Deliver a lightweight Hacker News reader optimized for speed, clarity, and respectful API usage.
## Run the program :
```
npx serve
```
or use Live severe extantion
## by :
-younsse amazzal
-abdlah belkhadir 

