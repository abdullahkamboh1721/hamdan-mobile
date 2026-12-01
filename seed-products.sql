-- ⚠️ Aap ke admin user create hone ke baad run karein
insert into products (name, brand, storage, pta_status, condition, price_type, price_min, price_max, battery_health, warranty, stock_status, featured, image_url) values
('iPhone 15 Pro Max', 'Apple', '256GB', 'PTA Approved', 'New', 'range', 385000, 410000, null, '7 days checking', 'Available', true, 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80'),
('iPhone 14 Pro', 'Apple', '128GB', 'Non-PTA', 'Used - Mint', 'range', 235000, 250000, '89%', '7 days checking', 'Available', true, 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800&q=80'),
('iPhone 13', 'Apple', '128GB', 'JV', 'Used - Good', 'exact', null, null, '85%', 'No warranty', 'Available', true, 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=800&q=80'),
('iPhone 12', 'Apple', '64GB', 'Factory Unlock', 'Used - Mint', 'range', 128000, 138000, '88%', '7 days checking', 'Available', false, 'https://images.unsplash.com/photo-1607936854279-55e8a4c64888?w=800&q=80'),
('Samsung Galaxy S25 Ultra', 'Samsung', '256GB', 'PTA Approved', 'New', 'range', 385000, 405000, null, '1 year official', 'Available', true, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80'),
('Samsung Galaxy S25', 'Samsung', '256GB', 'PTA Approved', 'New', 'exact', null, null, null, '1 year official', 'Available', true, 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=800&q=80'),
('Samsung Galaxy S24', 'Samsung', '256GB', 'Non-PTA', 'New', 'range', 245000, 260000, null, '7 days checking', 'Available', false, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80'),
('Google Pixel 9 Pro', 'Google', '256GB', 'CPID', 'New', 'range', 285000, 305000, null, '7 days checking', 'Available', true, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80'),
('Google Pixel 8', 'Google', '128GB', 'Non-PTA', 'Used - Mint', 'range', 165000, 178000, '91%', '7 days checking', 'Available', false, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80'),
('Google Pixel 7a', 'Google', '128GB', 'JV', 'Used - Good', 'exact', null, null, '87%', 'No warranty', 'Reserved', false, 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80');

-- ⚠️ 'exact' price wali rows mein price_exact manually set karein admin panel se