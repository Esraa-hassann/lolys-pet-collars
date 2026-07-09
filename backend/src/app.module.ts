import { Module } from '@nestjs/common';
import { PrismaModule } from './database/prisma.module';

// Controllers
import { CartController } from './modules/controllers/cart.controller';
import { CategoryController } from './modules/controllers/category.controller';
import { CustomerAddressController } from './modules/controllers/customer-address.controller';
import { CustomerController } from './modules/controllers/customer.controller';
import { OrderItemController } from './modules/controllers/order-item.controller';
import { OrderStatusHistoryController } from './modules/controllers/order-status-history.controller';
import { OrderController } from './modules/controllers/order.controller';
import { PaymentController } from './modules/controllers/payment.controller';
import { ProductImageController } from './modules/controllers/product-image.controller';
import { ProductVariantController } from './modules/controllers/product-variant.controller';
import { ProductController } from './modules/controllers/product.controller';
import { WishlistItemController } from './modules/controllers/wishlist-item.controller';
import { WishlistController } from './modules/controllers/wishlist.controller';
import { HealthController } from './modules/controllers/health.controller';
// Services
import { CartService } from './modules/services/cart.service';
import { CategoryService } from './modules/services/category.service';
import { CustomerAddressService } from './modules/services/customer-address.service';
import { CustomerService } from './modules/services/customer.service';
import { OrderItemService } from './modules/services/order-item.service';
import { OrderStatusHistoryService } from './modules/services/order-status-history.service';
import { OrderService } from './modules/services/order.service';
import { PaymentService } from './modules/services/payment.service';
import { ProductImageService } from './modules/services/product-image.service';
import { ProductVariantService } from './modules/services/product-variant.service';
import { ProductService } from './modules/services/product.service';
import { WishlistItemService } from './modules/services/wishlist-item.service';
import { WishlistService } from './modules/services/wishlist.service';
import { HealthService } from './modules/services/health.service';

@Module({
  imports: [PrismaModule],
  controllers: [
    CartController,
    CategoryController,
    CustomerAddressController,
    CustomerController,
    OrderItemController,
    OrderStatusHistoryController,
    OrderController,
    PaymentController,
    ProductImageController,
    ProductVariantController,
    ProductController,
    WishlistItemController,
    WishlistController,
    HealthController,
  ],
  providers: [
    CartService,
    CategoryService,
    CustomerAddressService,
    CustomerService,
    OrderItemService,
    OrderStatusHistoryService,
    OrderService,
    PaymentService,
    ProductImageService,
    ProductVariantService,
    ProductService,
    WishlistItemService,
    WishlistService,
    HealthService,
  ],
})
export class AppModule {}
