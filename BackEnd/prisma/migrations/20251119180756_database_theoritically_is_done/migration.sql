/*
  Warnings:

  - The primary key for the `OTPs` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `type` to the `OTPs` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "OTPType" AS ENUM ('emailVerification', 'emailChangement', 'passwordForget');

-- CreateEnum
CREATE TYPE "PurchaseRequestState" AS ENUM ('pending', 'accepted', 'refused');

-- DropForeignKey
ALTER TABLE "OTPs" DROP CONSTRAINT "OTPs_userId_fkey";

-- AlterTable
ALTER TABLE "OTPs" DROP CONSTRAINT "OTPs_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD COLUMN     "type" "OTPType" NOT NULL,
ADD CONSTRAINT "OTPs_pkey" PRIMARY KEY ("id");

-- CreateTable
CREATE TABLE "Books" (
    "ISBN" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "publisher" TEXT,
    "description" TEXT,
    "publishDate" CHAR(4),
    "language" TEXT,
    "coverPictureLink" TEXT,

    CONSTRAINT "Books_pkey" PRIMARY KEY ("ISBN")
);

-- CreateTable
CREATE TABLE "Announcements" (
    "id" SERIAL NOT NULL,
    "bookISBN" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "publisher" TEXT,
    "description" TEXT,
    "publishDate" CHAR(4),
    "language" TEXT,
    "coverPictureLink" TEXT,
    "state" INTEGER NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "sellerMessage" TEXT,

    CONSTRAINT "Announcements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnnouncementPictures" (
    "id" SERIAL NOT NULL,
    "announcementId" INTEGER NOT NULL,
    "AnnouncementPictureLink" TEXT NOT NULL,

    CONSTRAINT "AnnouncementPictures_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PurchaseRequests" (
    "id" SERIAL NOT NULL,
    "senderId" INTEGER NOT NULL,
    "announcementId" INTEGER NOT NULL,
    "sellerId" INTEGER NOT NULL,
    "senderEmail" TEXT NOT NULL,
    "senderPhoneNumber" TEXT NOT NULL,
    "requestMessage" TEXT,
    "state" "PurchaseRequestState" NOT NULL,

    CONSTRAINT "PurchaseRequests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SoldBooks" (
    "id" SERIAL NOT NULL,
    "bookISBN" TEXT NOT NULL,
    "buyerId" INTEGER NOT NULL,
    "sellerId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "SoldBooks_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Books_ISBN_key" ON "Books"("ISBN");

-- AddForeignKey
ALTER TABLE "OTPs" ADD CONSTRAINT "OTPs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Announcements" ADD CONSTRAINT "Announcements_bookISBN_fkey" FOREIGN KEY ("bookISBN") REFERENCES "Books"("ISBN") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Announcements" ADD CONSTRAINT "Announcements_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnnouncementPictures" ADD CONSTRAINT "AnnouncementPictures_announcementId_fkey" FOREIGN KEY ("announcementId") REFERENCES "Announcements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PurchaseRequests" ADD CONSTRAINT "PurchaseRequests_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PurchaseRequests" ADD CONSTRAINT "PurchaseRequests_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PurchaseRequests" ADD CONSTRAINT "PurchaseRequests_announcementId_fkey" FOREIGN KEY ("announcementId") REFERENCES "Announcements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SoldBooks" ADD CONSTRAINT "SoldBooks_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SoldBooks" ADD CONSTRAINT "SoldBooks_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
