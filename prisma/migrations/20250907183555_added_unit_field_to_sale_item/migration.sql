/*
  Warnings:

  - You are about to drop the column `unitPrice` on the `SaleItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."SaleItem" DROP COLUMN "unitPrice",
ADD COLUMN     "unit" "public"."UnitTypes";
