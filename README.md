# E-commerce Website

A multi-page online store front end (HTML, CSS, Bootstrap, JavaScript) with a PHP/MySQL script for user registration.

## Pages

| Page | File |
|---|---|
| Home: product grid | `pro.html` |
| Product details | `html pages/proudctdetails.html` |
| Cart: item count kept in `localStorage` | `html pages/cart.html` |
| Register | `html pages/register.html` |
| Sign in | `html pages/sign in.html` |

## Backend

`connection.php/connection.php` connects to a local MySQL database named `ecommerce` and registers users:

- prepared statement for the insert, so it is safe from SQL injection
- passwords are stored hashed with `password_hash`, never as plain text
- email format is validated before saving

Expected table:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);
```

## Run

1. Install XAMPP (or any PHP + MySQL setup) and copy the project into `htdocs`.
2. Create the `ecommerce` database and the `users` table above.
3. Open `http://localhost/<folder>/pro.html`.

## Tech

HTML5 · CSS3 · Bootstrap · JavaScript · PHP · MySQL
