# Anonymous-to-Authenticated Transition

## 1. Core Principle: No Silent Auto-Claiming
SAJAG never silently links prior anonymous browser checks to a newly signed-in or newly registered account.

## 2. Rationale
- Shared devices (family phones, cybercafes, workplace browsers) are common in Bangladesh.
- Auto-claiming prior anonymous checks could leak another person's sensitive checks into a user's personal history.

## 3. Explicit Transition
- Anonymous checking remains 100% functional without an account.
- Signing in only records future authenticated checks under `ownerUserId` or explicitly consented actions.
