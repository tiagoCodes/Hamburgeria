-- AddForeignKey
ALTER TABLE `Products` ADD CONSTRAINT `Products_categoryID_fkey` FOREIGN KEY (`categoryID`) REFERENCES `Category`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
