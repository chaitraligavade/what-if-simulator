CREATE TABLE `savedScenarios` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`scenario` text NOT NULL,
	`category` enum('finance','education','career','health','productivity','personal','custom') NOT NULL,
	`inputs` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `savedScenarios_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `simulations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`title` varchar(180) NOT NULL,
	`category` enum('finance','education','career','health','productivity','personal','custom') NOT NULL,
	`scenario` text NOT NULL,
	`inputs` json NOT NULL,
	`assumptions` json NOT NULL,
	`results` json NOT NULL,
	`riskLevel` enum('LOW','MODERATE','HIGH') NOT NULL,
	`confidence` int NOT NULL,
	`recommendations` json NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `simulations_id` PRIMARY KEY(`id`)
);
