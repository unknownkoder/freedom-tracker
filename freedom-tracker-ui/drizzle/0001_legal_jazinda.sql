CREATE TABLE `transaction_goal_junction` (
	`transaction_id` integer NOT NULL,
	`goal_id` integer NOT NULL,
	PRIMARY KEY(`transaction_id`, `goal_id`),
	FOREIGN KEY (`transaction_id`) REFERENCES `transactions`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`goal_id`) REFERENCES `goals`(`id`) ON UPDATE no action ON DELETE no action
);
