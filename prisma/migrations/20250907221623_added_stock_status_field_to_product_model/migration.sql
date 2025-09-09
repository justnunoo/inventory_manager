/*
  Warnings:

  - Made the column `unit` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "public"."StockStatus" AS ENUM ('IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK');

-- AlterTable
ALTER TABLE "public"."Product" ADD COLUMN     "stockStatus" "public"."StockStatus" NOT NULL DEFAULT 'OUT_OF_STOCK',
ALTER COLUMN "unit" SET NOT NULL,
ALTER COLUMN "unit" SET DEFAULT 'Yards';
