import { Lesson } from '../../lesson';

/**
 * SQL lessons. Basics are runnable single statements against a small, consistent
 * e-commerce schema; the data-structures track covers the relational structures
 * themselves — tables, keys, constraints, indexes and views.
 */
export const SQL_LESSONS: Lesson[] = [
  // ── basics ───────────────────────────────────────────────────────────────
  {
    id: 'sql-basics-select-all',
    langId: 'sql',
    category: 'basics',
    title: 'SELECT All Rows',
    filename: 'select_all.sql',
    summary:
      "The simplest query there is. SELECT * FROM users hands back every column of every row in the table — the first thing you reach for to see what's actually in there.",
    code: `SELECT *
FROM users;`,
  },
  {
    id: 'sql-basics-select-columns',
    langId: 'sql',
    category: 'basics',
    title: 'SELECT Columns',
    filename: 'select_columns.sql',
    summary:
      'Naming the columns you want keeps the result narrow and the order under your control. Asking only for name and email is cheaper than * and says plainly what the query is for.',
    code: `SELECT name, email
FROM users;`,
  },
  {
    id: 'sql-basics-where',
    langId: 'sql',
    category: 'basics',
    title: 'WHERE Filtering',
    filename: 'where.sql',
    summary:
      'WHERE keeps only the rows whose condition is true. Here the products table is filtered down to the ones still in stock — the workhorse clause behind almost every real query.',
    code: `SELECT name, price
FROM products
WHERE stock > 0;`,
  },
  {
    id: 'sql-basics-order-by',
    langId: 'sql',
    category: 'basics',
    title: 'ORDER BY',
    filename: 'order_by.sql',
    summary:
      'ORDER BY sorts the result by a column — ASC is the default, DESC flips it. This lists products from most expensive down, so the priciest rows surface first.',
    code: `SELECT name, price
FROM products
ORDER BY price DESC;`,
  },
  {
    id: 'sql-basics-distinct',
    langId: 'sql',
    category: 'basics',
    title: 'DISTINCT',
    filename: 'distinct.sql',
    summary:
      'DISTINCT collapses duplicate rows so each value appears once. Run it over orders.status and you get the set of states an order can be in, no repeats.',
    code: `SELECT DISTINCT status
FROM orders;`,
  },
  {
    id: 'sql-basics-limit-offset',
    langId: 'sql',
    category: 'basics',
    title: 'LIMIT and OFFSET',
    filename: 'limit_offset.sql',
    summary:
      'LIMIT caps how many rows come back; OFFSET skips some first. Pairing them with ORDER BY is how pagination works — this fetches the second page of ten products.',
    code: `SELECT name, price
FROM products
ORDER BY price
LIMIT 10 OFFSET 10;`,
  },
  {
    id: 'sql-basics-insert',
    langId: 'sql',
    category: 'basics',
    title: 'INSERT INTO',
    filename: 'insert.sql',
    summary:
      "INSERT adds a new row. List the columns you're filling, then give a matching VALUES tuple in the same order — anything left out falls back to its default.",
    code: `INSERT INTO users (name, email)
VALUES ('Ada Lovelace', 'ada@example.com');`,
  },
  {
    id: 'sql-basics-update',
    langId: 'sql',
    category: 'basics',
    title: 'UPDATE',
    filename: 'update.sql',
    summary:
      'UPDATE changes columns on rows that already exist. The WHERE clause is the safety rail — leave it off and SET rewrites every row in the table.',
    code: `UPDATE products
SET price = 19.99
WHERE id = 42;`,
  },
  {
    id: 'sql-basics-delete',
    langId: 'sql',
    category: 'basics',
    title: 'DELETE',
    filename: 'delete.sql',
    summary:
      'DELETE removes whole rows. Like UPDATE, it lives and dies by its WHERE — this clears out only the cancelled orders, leaving the rest untouched.',
    code: `DELETE FROM orders
WHERE status = 'cancelled';`,
  },
  {
    id: 'sql-basics-count',
    langId: 'sql',
    category: 'basics',
    title: 'COUNT(*)',
    filename: 'count.sql',
    summary:
      'COUNT(*) tallies the rows that survive the WHERE clause. The whole table collapses to a single number — here, how many orders have shipped.',
    code: `SELECT COUNT(*)
FROM orders
WHERE status = 'shipped';`,
  },
  {
    id: 'sql-basics-aggregates',
    langId: 'sql',
    category: 'basics',
    title: 'Aggregates',
    filename: 'aggregates.sql',
    summary:
      'SUM, AVG, MIN, and MAX each fold a column down to one value. Run over orders.total they describe the whole revenue picture in a single row.',
    code: `SELECT SUM(total), AVG(total), MIN(total), MAX(total)
FROM orders;`,
  },
  {
    id: 'sql-basics-group-by',
    langId: 'sql',
    category: 'basics',
    title: 'GROUP BY',
    filename: 'group_by.sql',
    summary:
      'GROUP BY splits rows into buckets so an aggregate runs once per bucket. Grouping orders by user_id turns one big total into a per-customer spend.',
    code: `SELECT user_id, SUM(total)
FROM orders
GROUP BY user_id;`,
  },
  {
    id: 'sql-basics-having',
    langId: 'sql',
    category: 'basics',
    title: 'HAVING',
    filename: 'having.sql',
    summary:
      'WHERE filters rows before grouping; HAVING filters the groups after. This keeps only the customers whose orders sum to more than 500.',
    code: `SELECT user_id, SUM(total)
FROM orders
GROUP BY user_id
HAVING SUM(total) > 500;`,
  },
  {
    id: 'sql-basics-inner-join',
    langId: 'sql',
    category: 'basics',
    title: 'INNER JOIN',
    filename: 'inner_join.sql',
    summary:
      'INNER JOIN stitches two tables together on a matching key, keeping only rows that pair up on both sides. Here each order is matched to the user who placed it.',
    code: `SELECT users.name, orders.total
FROM orders
INNER JOIN users ON users.id = orders.user_id;`,
  },
  {
    id: 'sql-basics-left-join',
    langId: 'sql',
    category: 'basics',
    title: 'LEFT JOIN',
    filename: 'left_join.sql',
    summary:
      'LEFT JOIN keeps every row from the left table even when the right side has no match, filling the gaps with NULL. This lists all users, with their order totals where they exist.',
    code: `SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON orders.user_id = users.id;`,
  },
  {
    id: 'sql-basics-aliases',
    langId: 'sql',
    category: 'basics',
    title: 'Aliases (AS)',
    filename: 'aliases.sql',
    summary:
      'AS renames a column or table for the duration of the query. Short table aliases keep JOINs readable, and a column alias gives the result a cleaner header.',
    code: `SELECT u.name AS customer, o.total AS amount
FROM orders AS o
JOIN users AS u ON u.id = o.user_id;`,
  },
  {
    id: 'sql-basics-like',
    langId: 'sql',
    category: 'basics',
    title: 'LIKE',
    filename: 'like.sql',
    summary:
      'LIKE matches text against a pattern: % stands for any run of characters, _ for exactly one. This finds every user whose email ends in the example.com domain.',
    code: `SELECT name, email
FROM users
WHERE email LIKE '%@example.com';`,
  },
  {
    id: 'sql-basics-in-between',
    langId: 'sql',
    category: 'basics',
    title: 'IN and BETWEEN',
    filename: 'in_between.sql',
    summary:
      'IN tests membership in a list; BETWEEN tests an inclusive range. Together they replace a pile of OR conditions with one readable filter.',
    code: `SELECT name, price
FROM products
WHERE stock IN (0, 1, 2)
  AND price BETWEEN 10 AND 50;`,
  },
  {
    id: 'sql-basics-case',
    langId: 'sql',
    category: 'basics',
    title: 'CASE Expression',
    filename: 'case.sql',
    summary:
      "CASE is SQL's if/else inside a query: it walks the WHEN branches top to bottom and returns the first match, with ELSE as the catch-all. Here it labels each product by stock level.",
    code: `SELECT name,
  CASE
    WHEN stock = 0 THEN 'out'
    WHEN stock < 10 THEN 'low'
    ELSE 'ok'
  END AS availability
FROM products;`,
  },
  {
    id: 'sql-basics-subquery',
    langId: 'sql',
    category: 'basics',
    title: 'Subquery',
    filename: 'subquery.sql',
    summary:
      'A subquery is a query nested inside another, run to feed the outer one. This finds users who have placed at least one order by checking IN against the inner result.',
    code: `SELECT name
FROM users
WHERE id IN (
  SELECT user_id
  FROM orders
);`,
  },
  // ── data structures ──────────────────────────────────────────────────────
  {
    id: 'sql-data-structures-create-table',
    langId: 'sql',
    category: 'data-structures',
    title: 'CREATE TABLE',
    filename: 'create_table.sql',
    summary:
      'CREATE TABLE defines the shape of your data: each line names a column and its type. This is the users table the rest of the schema is built around.',
    code: `CREATE TABLE users (
  id INTEGER,
  name TEXT,
  email TEXT,
  created_at DATE
);`,
  },
  {
    id: 'sql-data-structures-data-types',
    langId: 'sql',
    category: 'data-structures',
    title: 'Column Data Types',
    filename: 'data_types.sql',
    summary:
      'Each column declares what kind of value it stores — whole numbers, free text, decimals, dates, true/false. Choosing the right type lets the database validate and pack the data for you.',
    code: `CREATE TABLE products (
  id INTEGER,
  name TEXT,
  price REAL,
  added_on DATE,
  in_stock BOOLEAN
);`,
  },
  {
    id: 'sql-data-structures-primary-key',
    langId: 'sql',
    category: 'data-structures',
    title: 'PRIMARY KEY',
    filename: 'primary_key.sql',
    summary:
      "A PRIMARY KEY is the column that uniquely names each row — no two rows may share it, and none may leave it NULL. It's the handle every other table uses to point back at this one.",
    code: `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT,
  email TEXT
);`,
  },
  {
    id: 'sql-data-structures-foreign-key',
    langId: 'sql',
    category: 'data-structures',
    title: 'FOREIGN KEY',
    filename: 'foreign_key.sql',
    summary:
      "A FOREIGN KEY ties a column to the primary key of another table, so every order must name a real user. The database then refuses rows that point at someone who doesn't exist.",
    code: `CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  user_id INTEGER,
  total REAL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);`,
  },
  {
    id: 'sql-data-structures-not-null-default',
    langId: 'sql',
    category: 'data-structures',
    title: 'NOT NULL and DEFAULT',
    filename: 'not_null_default.sql',
    summary:
      "NOT NULL forbids a missing value; DEFAULT supplies one when you don't. Together they guarantee every order arrives with a total and a sensible starting status.",
    code: `CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  total REAL NOT NULL,
  status TEXT DEFAULT 'pending'
);`,
  },
  {
    id: 'sql-data-structures-unique',
    langId: 'sql',
    category: 'data-structures',
    title: 'UNIQUE Constraint',
    filename: 'unique.sql',
    summary:
      'UNIQUE lets a column hold any value but never the same one twice, so no two users can register the same email. The database enforces it on every insert and update.',
    code: `CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT
);`,
  },
  {
    id: 'sql-data-structures-create-index',
    langId: 'sql',
    category: 'data-structures',
    title: 'CREATE INDEX',
    filename: 'create_index.sql',
    summary:
      'An index is a lookup structure the database keeps on the side so it can find matching rows without scanning the whole table. Build one on the columns you filter or join by most.',
    code: `CREATE INDEX idx_orders_user_id
  ON orders (user_id);`,
  },
  {
    id: 'sql-data-structures-create-view',
    langId: 'sql',
    category: 'data-structures',
    title: 'CREATE VIEW',
    filename: 'create_view.sql',
    summary:
      'A view is a saved query you can read from like a table. Naming a complex SELECT once lets you query active_orders everywhere instead of repeating the filter.',
    code: `CREATE VIEW active_orders AS
  SELECT id, user_id, total
  FROM orders
  WHERE status = 'pending';`,
  },
  {
    id: 'sql-data-structures-alter-table',
    langId: 'sql',
    category: 'data-structures',
    title: 'ALTER TABLE ADD COLUMN',
    filename: 'alter_table.sql',
    summary:
      'ALTER TABLE changes a table that already holds data. ADD COLUMN tacks on a new field — existing rows get its default, so you can grow the schema without rebuilding it.',
    code: `ALTER TABLE users
  ADD COLUMN phone TEXT;`,
  },
  {
    id: 'sql-data-structures-junction-table',
    langId: 'sql',
    category: 'data-structures',
    title: 'Junction Table',
    filename: 'junction_table.sql',
    summary:
      'A junction table models a many-to-many link: each row pairs one order with one product, so an order can hold many products and a product can appear in many orders. The two foreign keys together form the primary key.',
    code: `CREATE TABLE order_items (
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER,
  PRIMARY KEY (order_id, product_id)
);`,
  },
];
