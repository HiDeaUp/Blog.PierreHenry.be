+++
title = "The Test I’d Ask for Before Accepting an AI-Generated Booking API"
slug = "test-ai-generated-code-concurrent-bookings"
date = "2026-12-29T20:27:00+00:00"
draft = false
description = "Two requests see the last available slot. Run a two-session PostgreSQL test to see why a passing availability check can still produce a double booking."
summary = "I can read every line of a generated function and still miss the bug. It takes two customers and one available appointment to show it."
tags = ["PostgreSQL", "concurrency", "AI", "code review", "software engineering"]
priority = true
priority_topics = ["tech"]
original_title = "AI Writes Code, So Where Should SOFTWARE ENGINEERS Put Their Effort?"
source_medium = "https://medium.com/@phenrysay/fdde3bd27311"
source_youtube = "https://www.youtube.com/watch?v=D4C6VM4xp6A"
+++

“Can you write me a test for this function?”

I quite like asking a coding assistant that question. There's one thing I like doing even more. I close the function and ask myself what would really annoy me if I were the person using the application.

Say I've booked the last appointment you have on Friday. I've received the confirmation, arranged my afternoon around it and turned up. You've got somebody else sitting there with a confirmation for the very same time.

Which one of us is going home?

{{< figure src="/images/blog/two-chairs-one-appointment.webp" alt="Two leather armchairs facing each other across a coffee table by the fire." title="There’s a chair for each of us. We’ve only got one appointment." caption="There’s a chair for each of us. We’ve only got one appointment. – Photo by Pierre-Henry" >}}

## The test I'd expect to pass

Imagine an assistant has written a booking endpoint. It looks for a reservation, inserts one if the slot is available and returns a confirmation. The tests book a free slot, then try to book it again. Lovely. The second request gets rejected.

Now put a little space between the lookup and the insert. Two people can both finish the lookup before either of them gets around to writing anything.

This is where I want to be very precise about the product. For this example a slot is a single, predefined appointment with capacity for one person. The same slot ID is used by everybody trying to book it. Two overlapping appointments with different IDs would need a different constraint.

I can reproduce this with two PostgreSQL sessions connected to the same test database. Use the default Read Committed isolation level and leave autocommit on in terminal B. No front end, no coding assistant and no need to click two buttons at exactly the same time.

## Leave the first transaction open

Run this once in a fresh test database. Let the statement commit before you start the experiment.

```sql
CREATE TABLE demo_booking (
    slot_id bigint PRIMARY KEY,
    customer_id bigint NOT NULL
);
```

In terminal A:

```sql
BEGIN;
INSERT INTO demo_booking (slot_id, customer_id)
VALUES (42, 7)
ON CONFLICT (slot_id) DO NOTHING
RETURNING customer_id;
```

You get `7`. Leave that terminal alone for a moment. In B, try the availability check first:

```sql
SELECT * FROM demo_booking WHERE slot_id = 42;
```

Empty. I know I just booked it! At [Read Committed](https://www.postgresql.org/docs/current/transaction-iso.html#XACT-READ-COMMITTED), B can’t see A’s uncommitted insert.

Still in B, run the insert:

```sql
INSERT INTO demo_booking (slot_id, customer_id)
VALUES (42, 9)
ON CONFLICT (slot_id) DO NOTHING
RETURNING customer_id;
```

Here comes my favourite bit. Terminal B waits. Go back to A and run `COMMIT;`. B finishes and returns **zero rows**. The second customer hasn’t booked anything. The [primary key](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS) is what prevents the second booking. [ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT) lets the application handle that particular outcome.

Repeat the experiment with slot 43. This time run `ROLLBACK;` in A. B can now insert the row and returns `9`. If my application had sent the first email as soon as it saw `7`, I'd have a very interesting conversation with the first customer.

## What would you like me to tell the customer?

A successful insert still needs to commit. For a new reservation I'd return a confirmation after that commit. If somebody else got the appointment, I can return HTTP `409 Conflict` and offer another time. For a reliable email I’d store the notification job in the same transaction as the booking, only when the insert succeeds. The worker can then pick it up after commit.

Now imagine the reservation went through, but the response never reached my phone. I tap again. Am I really supposed to get a message saying somebody else took my appointment? I'm the somebody else!

That's a separate test. I'd keep a request ID scoped to the authenticated customer, associate it with the original request and result, and check that a retry with the same details returns that result. Reusing the ID with different details should fail. I also want to know how long the application retains those IDs. I’ve written about [the decisions I document before automating a process](/blog/why-i-document-a-process-before-i-automate-it/).

And if your Friday appointment is a class with 20 places, please don’t copy my primary key. You’d have a very quiet class.

Before you ask your assistant for another test, try finishing this sentence with the person who runs the business. “Two customers have just received a confirmation for the same slot. What do we owe each of them?”

I'd love to know whether that conversation changes the test you were going to write.
