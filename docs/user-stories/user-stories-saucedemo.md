# User Stories: Sauce Demo (saucedemo.com)

## Pages

- Login: https://www.saucedemo.com/
- Products: https://www.saucedemo.com/inventory.html
- Cart: https://www.saucedemo.com/cart.html
- Checkout step one: https://www.saucedemo.com/checkout-step-one.html
- Checkout step two: https://www.saucedemo.com/checkout-step-two.html
- Checkout complete: https://www.saucedemo.com/checkout-complete.html

## Test users (scope)

- In scope: `standard_user`, `locked_out_user`
- Out of scope: `problem_user`, `performance_glitch_user`, `visual_user`

---

## US-01: Log in

**Page:** Login (https://www.saucedemo.com/)

As a user, I want to log in with my username and password, so that I can see the products.

- Valid username and password open the Products page (/inventory.html).
- Wrong username or wrong password shows: "Epic sadface: Username and password do not match any user in this service".
- Empty username shows: "Epic sadface: Username is required".
- Empty password shows: "Epic sadface: Password is required".
- If both fields are empty, the error is: "Epic sadface: Username is required".
- A `locked_out_user` sees: "Epic sadface: Sorry, this user has been locked out."

---

## US-02: Session ends after 10 minutes

**Pages:** All protected pages

As a user, I want my session to end 10 minutes after I log in, so that my account stays safe.

- The 10-minute timer starts at login and does not reset with activity.
- At exactly 10:00 after login, the session has ended. Test 9:59 (still logged in), 10:00 (logged out), and 10:01 (logged out).
- After 10 minutes, the session ends, but the cart items stay saved.
- A page reload after the timeout counts as the first click, so the user is sent to the login page.
- The Back button after the timeout also counts as the first click, so the user is sent to the login page.
- The login page shows: "Epic sadface: You can only access '<page>' when you are logged in." Here `<page>` is the path of the protected page the user tried to open (for example '/checkout-step-two.html'). With the Back button, this is the previous page, not the current one.
- The same error appears if a protected URL (for example /cart.html) is opened directly while logged out.

---

## US-03: View products

**Page:** Products (https://www.saucedemo.com/inventory.html)

As a user, I want to see the product list, so that I can choose items to buy.

- Each item shows its name, description, price, and image.
- The sort dropdown shows Name (A to Z), Name (Z to A), Price (low to high), and Price (high to low), with Name (A to Z) selected by default.
- Choosing a sort option reorders the products by name or by price in that order.

---

## US-04: Add and remove items from the cart

**Page:** Products (https://www.saucedemo.com/inventory.html)

As a user, I want to add and remove items, so that I can choose what to buy.

- "Add to cart" changes to "Remove" and the cart badge count goes up by 1.
- "Remove" returns the item to "Add to cart" and lowers the badge count by 1.
- After a page reload or Back navigation, the badge count and the "Remove" buttons stay the same.
- When the cart count is 0, the cart icon stays visible, but the badge number is hidden. It does not show "0".

---

## US-05: View my cart

**Page:** Cart (https://www.saucedemo.com/cart.html)

As a user, I want to see my cart, so that I can check my items before checkout.

- The cart shows the selected items with name, price, and quantity.
- An empty cart shows no items.
- After a page reload, or Back navigation from Checkout step one, the cart items stay the same.
- "Continue Shopping" returns me to the Products page (/inventory.html) with my cart unchanged.
- "Checkout" opens Checkout step one (/checkout-step-one.html).
- "Checkout" also works with an empty cart and opens Checkout step one.

---

## US-06: Enter shipping information

**Page:** Checkout step one (https://www.saucedemo.com/checkout-step-one.html)

As a user, I want to enter my name and postal code, so that the order can be shipped.

- Fields are checked in this order: First Name, then Last Name, then Postal Code.
- Only the first empty field shows its error:
  - "Error: First Name is required"
  - "Error: Last Name is required"
  - "Error: Postal Code is required"
- There are no format or length rules. Any text is accepted in each field.
- A field with only spaces counts as empty and shows its error.
- If I go Back from Checkout step two, the form fields are reset and do not keep their values.
- A page reload on Checkout step one also clears the form fields.
- "Continue" opens Checkout step two (/checkout-step-two.html).
- "Cancel" returns me to the Cart (/cart.html).

---

## US-07: Review the order summary

**Page:** Checkout step two (https://www.saucedemo.com/checkout-step-two.html)

As a user, I want to see the order summary and total, so that I can check the price before I buy.

- The overview shows the selected items, Payment Information, Shipping Information, Item total, Tax, and Total.
- Tax = 8% of Item total, rounded to 2 decimals. (Example from the sample receipt: $39.98 gives $3.20 tax.)
- Total = Item total + Tax.
- After a page reload, the cart items and totals stay the same.
- "Cancel" returns me to the Products page (/inventory.html).

---

## US-08: Complete the order

**Page:** Checkout complete (https://www.saucedemo.com/checkout-complete.html)

As a user, I want to finish my order, so that I know it was placed.

- "Finish" on Checkout step two opens the Checkout complete page (/checkout-complete.html).
- The confirmation page shows "Thank you for your order!".
- Text: "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
- The cart is empty after the order is complete. It stays empty after a page reload or Back navigation.
- Back from Checkout complete opens Checkout step two with no items, and the totals show "Item total: $0", "Tax: $0.00", and "Total: $0.00".
- A new order after a finished order has only the new items.
- "Back Home" returns me to the Products page (/inventory.html).

---

## US-09: Generate a PDF of my order

**Page:** Checkout complete (https://www.saucedemo.com/checkout-complete.html)

As a user, I want to download a PDF of my order after it is complete, so that I have a record of it.

**Status:** Available on the live site.

- After US-08, a "Generate PDF order" option is visible on the confirmation page.
- Clicking it creates a PDF file that downloads to my device.
- The PDF shows the "Swag Labs" and "Order Receipt" header, the order date and time, and Ship To (name and postal code).
- The order date and time format is "December 21, 2026 at 10:39 AM" (in the local time of the user's device).
- The PDF file name format is "swag-labs-order-2026-12-21_03-39-59.pdf" (date, then time in UTC).
- The item list has three columns: Quantity, Description, and Price.
- Each item's quantity is 1. The cart allows only one of each item, so a quantity above 1 is not needed.
- The PDF ends with Item total, Tax, Total, and this thank-you line: "Thank you for your order! It has been dispatched, and will arrive just as fast as the pony can get there."
- Item total = sum of (quantity × price) for all items.
- The option is not shown before the order is complete.
- The PDF can still be downloaded after the session has expired (US-02).

---

## US-10: Log out

**Pages:** Products and other protected pages

As a user, I want to log out, so that nobody else can use my account.

- "Logout" in the menu (US-11) ends the session and returns me to the login page (https://www.saucedemo.com/).
- After logout, the Back button does not show protected pages (the US-02 error appears).
- The error's `<page>` is the protected page the Back button tries to open.
- After logout and a new login, the cart items are still there.

---

## US-11: Use the side menu

**Pages:** Products and other protected pages

As a user, I want to open the side menu, so that I can move around the site and manage my session.

- A menu button (hamburger icon) opens the menu on protected pages.
- The menu shows: All Items, Dynamic Catalog, About, Logout, and Reset App State.
- "All Items" opens the Products page (/inventory.html).
- "Dynamic Catalog" opens a submenu with 3 options. Clicking an option redirects to its page:
  - "Lazy Load" opens https://www.saucedemo.com/dynamic-catalog-lazy-load.html
  - "Spinner" opens https://www.saucedemo.com/dynamic-catalog-spinner.html
  - "Slider" opens https://www.saucedemo.com/dynamic-catalog-slider.html
- "About" opens the Sauce Labs website in the same tab (https://saucelabs.com/)
- "Logout" ends the session (see US-10).
- "Reset App State" empties the cart, removes the cart badge count, and sets every product button back to "Add to cart". The user stays logged in.
- "Reset App State" works the same from every protected page except the Cart page.
- On the Cart page, "Reset App State" hides the cart badge, but the listed products stay on the page.
  - After a page reload, the products are gone from the Cart page.
  - Without a reload, "Checkout" continues with these products, and Checkout step two shows them.
- After a page reload or Back navigation, the cart stays empty.
- The "X" button closes the menu.
