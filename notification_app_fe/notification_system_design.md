# Stage 1

## Priority Strategy

Weights:
- Placement = 3
- Result = 2
- Event = 1

Notifications are sorted by:
1. Weight (descending)
2. Timestamp (newest first)

Top 10 notifications are returned using slice(0,10).

## Time Complexity

Sorting: O(n log n)

## Handling Continuous Notifications

When new notifications arrive:
- Fetch latest notifications
- Recompute priority
- Sort again
- Maintain only top N records