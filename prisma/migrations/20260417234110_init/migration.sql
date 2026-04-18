-- CreateTable
CREATE TABLE "messages" (
    "id" SERIAL NOT NULL,
    "client_offset" TEXT NOT NULL,
    "content" TEXT NOT NULL,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "messages_client_offset_key" ON "messages"("client_offset");
