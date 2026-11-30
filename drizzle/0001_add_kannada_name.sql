-- Adds an optional Kannada-script name to each dish. Additive and safe for existing rows (starts empty).
-- To undo by hand if ever needed: ALTER TABLE `products` DROP COLUMN `name_kannada`;
ALTER TABLE `products` ADD `name_kannada` text;