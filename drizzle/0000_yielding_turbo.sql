CREATE TABLE `ayah_translations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ayah_id` integer NOT NULL,
	`language_code` text DEFAULT 'id' NOT NULL,
	`translator_name` text NOT NULL,
	`text` text NOT NULL,
	FOREIGN KEY (`ayah_id`) REFERENCES `ayahs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_translation_ayah_lang` ON `ayah_translations` (`ayah_id`,`language_code`,`translator_name`);--> statement-breakpoint
CREATE TABLE `ayahs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`surah_id` integer NOT NULL,
	`ayah_number` integer NOT NULL,
	`ayah_key` text NOT NULL,
	`text_arabic` text NOT NULL,
	`text_transliteration` text,
	`juz_number` integer NOT NULL,
	`page_number` integer,
	FOREIGN KEY (`surah_id`) REFERENCES `surahs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_ayah_surah_number` ON `ayahs` (`surah_id`,`ayah_number`);--> statement-breakpoint
CREATE UNIQUE INDEX `idx_ayah_key` ON `ayahs` (`ayah_key`);--> statement-breakpoint
CREATE TABLE `juz` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`juz_number` integer NOT NULL,
	`start_surah_id` integer,
	`start_ayah_number` integer NOT NULL,
	`end_surah_id` integer,
	`end_ayah_number` integer NOT NULL,
	FOREIGN KEY (`start_surah_id`) REFERENCES `surahs`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`end_surah_id`) REFERENCES `surahs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `juz_juz_number_unique` ON `juz` (`juz_number`);--> statement-breakpoint
CREATE TABLE `surahs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`surah_number` integer NOT NULL,
	`name_arabic` text NOT NULL,
	`name_latin` text NOT NULL,
	`name_translation` text NOT NULL,
	`revelation_type` text NOT NULL,
	`total_ayahs` integer NOT NULL,
	`order` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `surahs_surah_number_unique` ON `surahs` (`surah_number`);--> statement-breakpoint
CREATE TABLE `hadith_books` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`name_arabic` text NOT NULL,
	`name_latin` text NOT NULL,
	`author_arabic` text,
	`author_latin` text,
	`total_hadiths` integer NOT NULL,
	`description` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hadith_books_slug_unique` ON `hadith_books` (`slug`);--> statement-breakpoint
CREATE TABLE `hadith_chapters` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`book_id` integer NOT NULL,
	`chapter_number` integer NOT NULL,
	`name_arabic` text,
	`name_latin` text NOT NULL,
	FOREIGN KEY (`book_id`) REFERENCES `hadith_books`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_chapter_book_number` ON `hadith_chapters` (`book_id`,`chapter_number`);--> statement-breakpoint
CREATE TABLE `hadith_translations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`hadith_id` integer NOT NULL,
	`language_code` text DEFAULT 'id' NOT NULL,
	`translator_name` text,
	`text` text NOT NULL,
	FOREIGN KEY (`hadith_id`) REFERENCES `hadiths`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_hadith_trans_lang` ON `hadith_translations` (`hadith_id`,`language_code`);--> statement-breakpoint
CREATE TABLE `hadiths` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`book_id` integer NOT NULL,
	`chapter_id` integer,
	`hadith_number` integer NOT NULL,
	`text_arabic` text NOT NULL,
	`narrator_chain` text,
	`grading` text,
	`graded_by` text,
	FOREIGN KEY (`book_id`) REFERENCES `hadith_books`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`chapter_id`) REFERENCES `hadith_chapters`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_hadith_book_number` ON `hadiths` (`book_id`,`hadith_number`);--> statement-breakpoint
CREATE TABLE `fiqh_articles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`subcategory_id` integer NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`summary` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT '' NOT NULL,
	FOREIGN KEY (`subcategory_id`) REFERENCES `fiqh_subcategories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_article_slug` ON `fiqh_articles` (`subcategory_id`,`slug`);--> statement-breakpoint
CREATE TABLE `fiqh_categories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`name_arabic` text,
	`name` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `fiqh_categories_slug_unique` ON `fiqh_categories` (`slug`);--> statement-breakpoint
CREATE TABLE `fiqh_dalil` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`article_id` integer NOT NULL,
	`dalil_type` text NOT NULL,
	`ayah_id` integer,
	`hadith_id` integer,
	`explanation` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`article_id`) REFERENCES `fiqh_articles`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`ayah_id`) REFERENCES `ayahs`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`hadith_id`) REFERENCES `hadiths`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `fiqh_subcategories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`category_id` integer NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `fiqh_categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_subcategory_slug` ON `fiqh_subcategories` (`category_id`,`slug`);--> statement-breakpoint
CREATE TABLE `chat_messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`session_id` text NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`sources` text,
	`created_at` text DEFAULT '' NOT NULL,
	FOREIGN KEY (`session_id`) REFERENCES `chat_sessions`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `chat_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text,
	`created_at` text DEFAULT '' NOT NULL,
	`updated_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `embeddings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`source_type` text NOT NULL,
	`source_id` integer NOT NULL,
	`chunk_index` integer DEFAULT 0 NOT NULL,
	`chunk_text` text NOT NULL,
	`embedding` text NOT NULL,
	`metadata` text,
	`created_at` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_embedding_source` ON `embeddings` (`source_type`,`source_id`,`chunk_index`);