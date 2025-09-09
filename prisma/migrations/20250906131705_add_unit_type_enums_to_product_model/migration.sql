/*
  Warnings:

  - The `unit` column on the `Product` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `StockLevel` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."UnitTypes" AS ENUM ('Pieces', 'Yards', 'Rolls', 'Sets');

-- DropForeignKey
ALTER TABLE "public"."StockLevel" DROP CONSTRAINT "StockLevel_productId_fkey";

-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "stock" INTEGER DEFAULT 1,
ALTER COLUMN "description" SET DEFAULT '',
DROP COLUMN "unit",
ADD COLUMN     "unit" "public"."UnitTypes";

-- DropTable
DROP TABLE "public"."StockLevel";
