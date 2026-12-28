# Cloud Kitchen
- `index.html`: owner website (items, low-stock alerts, portfolio, requests, UPI history)
- `app/`: mobile web app (cart, requests, daily groceries, UPI payments)

## Go live
GitHub repo > Settings > Pages > Deploy from a branch > `main`, `/ (root)`.

## Limits of this first version
- Data is saved in one browser on one device. Real customers need a backend and login.
- UPI payments are confirmed by hand. Automatic confirmation needs a payment gateway.
