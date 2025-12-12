/*
  Warnings:

  - You are about to drop the column `AnnouncementPictureLink` on the `AnnouncementPictures` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id]` on the table `Users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `announcementPictureLink` to the `AnnouncementPictures` table without a default value. This is not possible if the table is not empty.
  - Added the required column `announcementPicturePublicId` to the `AnnouncementPictures` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "AnnouncementPictures" DROP COLUMN "AnnouncementPictureLink",
ADD COLUMN     "announcementPictureLink" TEXT NOT NULL,
ADD COLUMN     "announcementPicturePublicId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Users" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "profilePicturePublicId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Users_id_key" ON "Users"("id");
