/*
  Warnings:

  - You are about to alter the column `categoryID` on the `Products` table. The data in that column could be lost. The data in that column will be cast from `VarChar(256)` to `Int`.

*/
-- AlterTable
ALTER TABLE `Products` MODIFY `categoryID` INTEGER NOT NULL;
