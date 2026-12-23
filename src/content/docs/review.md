---
title: Reviewing a retry policy
description: A review procedure for lost acknowledgements.
---
A client times out after submitting an order. The server may have committed the order before its response was lost. Repeating the request with a new key could create another order.

## Establish the invariant
One account and one request key identify at most one order. Store a fingerprint of the payload so that reuse with different inputs fails explicitly.

## Inspect the transaction
Enforce uniqueness on the account and key. Write the order and its replayable result in one transaction. Concurrent requests must resolve to the committed result. If the transaction aborts, a subsequent attempt can take over.

## Exercise failure paths
Drop the response after commit. Retry concurrently with the original key. Compare order IDs and count durable rows. Repeat with a different payload and verify a conflict. Record the retention window for keys.

## State the boundary
A database transaction cannot roll back an external charge. Test downstream idempotency and reconciliation independently.

[PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Return to Super SDE](../#handbook)
