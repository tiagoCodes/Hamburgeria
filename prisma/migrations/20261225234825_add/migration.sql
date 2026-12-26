/*
  Warnings:

  - Added the required column `offers` to the `Products` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Products` ADD COLUMN `offers` BOOLEAN NOT NULL;
