CREATE TABLE `journal_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`content` text NOT NULL,
	`images` text DEFAULT '[]' NOT NULL,
	`created_at` text NOT NULL
);
