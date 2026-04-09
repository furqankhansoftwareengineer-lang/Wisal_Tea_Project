# Database Design

## Core Entities

- Users
- Categories
- Products
- Orders
- OrderItems
- Reviews

## Normalization Goals

- Categories are stored separately from products
- Order items are stored separately from orders to support multiple products per order
- Reviews reference both users and products

## Indexing Strategy

Recommended indexes:

- `products.slug`
- `products.category_id`
- `products.is_active`
- `orders.user_id`
- `orders.status`
- `order_items.order_id`
- `reviews.product_id`
- `reviews.user_id`

## Relationship Summary

- A category has many products
- A user has many orders
- An order has many order items
- A product can appear in many order items
- A user can write many reviews
- A product can have many reviews
