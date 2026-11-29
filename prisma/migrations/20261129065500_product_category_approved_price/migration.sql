-- CreateIndex
CREATE INDEX "Product_categoryId_isApproved_price_idx" ON "Product"("categoryId", "isApproved", "price");