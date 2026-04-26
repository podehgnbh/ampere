CREATE TABLE `admins` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` varchar(100) NOT NULL,
	`passwordHash` text NOT NULL,
	`email` varchar(320) NOT NULL,
	`twoFactorSecret` varchar(255),
	`twoFactorEnabled` boolean NOT NULL DEFAULT false,
	`isActive` boolean NOT NULL DEFAULT true,
	`lastLogin` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `admins_id` PRIMARY KEY(`id`),
	CONSTRAINT `admins_username_unique` UNIQUE(`username`),
	CONSTRAINT `admins_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `audit_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`adminId` int NOT NULL,
	`action` varchar(100) NOT NULL,
	`targetUserId` int,
	`details` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `registered_users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`passwordHash` text NOT NULL,
	`userToken` varchar(255) NOT NULL,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `registered_users_id` PRIMARY KEY(`id`),
	CONSTRAINT `registered_users_username_unique` UNIQUE(`username`),
	CONSTRAINT `registered_users_email_unique` UNIQUE(`email`),
	CONSTRAINT `registered_users_userToken_unique` UNIQUE(`userToken`)
);
--> statement-breakpoint
CREATE TABLE `subscription_codes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`code` varchar(50) NOT NULL,
	`durationDays` int NOT NULL DEFAULT 30,
	`trialDays` int NOT NULL DEFAULT 3,
	`isUsed` boolean NOT NULL DEFAULT false,
	`usedBy` int,
	`usedAt` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`expiresAt` datetime,
	CONSTRAINT `subscription_codes_id` PRIMARY KEY(`id`),
	CONSTRAINT `subscription_codes_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `subscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`codeId` int NOT NULL,
	`startDate` datetime NOT NULL,
	`trialEndDate` datetime,
	`endDate` datetime NOT NULL,
	`isActive` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscriptions_id` PRIMARY KEY(`id`)
);
