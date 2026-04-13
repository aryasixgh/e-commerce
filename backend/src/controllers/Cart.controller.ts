import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../data.source";
import { CartItem } from "../entities/CartItem";
import { BadRequestError } from "../utils/ErrorTypes.util";

export class CartController {
  private cartRepo = AppDataSource.getRepository(CartItem);
  /**
   * Function to get a users cart, select cartItems where user.id = :id
   * @param req
   * @param res
   * @param next
   */
  getCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;

      const cart = await this.cartRepo
        .createQueryBuilder("cartItem")
        .leftJoinAndSelect("cartItem.product", "product")
        .where("cartItem.user = :userId", { userId })
        .getMany();

      const totalPrice = cart.reduce((acc, item) => {
        const price = Number(item.product.price);
        return acc + price * item.itemQuantity;
      }, 0);

      res.status(200).json({
        success: true,
        message: "Cart for user",
        data: {
          totalPrice: Number(totalPrice.toFixed(2)),
          cart,
        },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Function to add an item to the cart (adds if item doesnt exist, updates quantity if it does exist)
   * Use to update (add) quantity
   * @param req
   * @param res
   * @param next
   */
  addItemToCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      const { itemId, itemQty } = req.body;

      if (!itemId || !itemQty) {
        return next(new BadRequestError("Missing itemId and itemQty"));
      }

      let cartItem = await this.cartRepo.findOne({
        where: { user: { id: userId }, product: { id: itemId } },
      });

      let message = "";

      if (cartItem) {
        cartItem.itemQuantity += Number(itemQty);
        message = "Item already exists, quantity updated";
      } else {
        cartItem = this.cartRepo.create({
          itemQuantity: Number(itemQty),
          addedOn: new Date(),
          product: { id: itemId },
          user: { id: userId },
        });

        message = "Item added to cart";
      }
      await this.cartRepo.save(cartItem);

      res
        .status(200)
        .json({ success: true, message: message, data: { cartItem } });
    } catch (err) {
      next(err);
    }
  };
  /**
   * Function to reduce quantity of items in cart by 1 / deletes item if quanity below 1
   * @param req
   * @param res
   * @param next
   */
  reduceItemFromCart = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const cartId = parseInt(req.params.cartId as string);

      if (isNaN(cartId)) {
        return next(new BadRequestError("Invalid or missing cartId"));
      }

      let cartItem = await this.cartRepo.findOne({
        where: { id: cartId, user: { id: userId } },
      });

      if (!cartItem) {
        return next(
          new BadRequestError("This item does not exist in your cart"),
        );
      }

      let message = "";
      let quantity = 0;

      if (cartItem.itemQuantity > 1) {
        cartItem.itemQuantity -= 1;
        await this.cartRepo.save(cartItem);
        message = "Quantity reduced";
        quantity = cartItem.itemQuantity;
      } else {
        message = "Delted item from Cart";
        await this.cartRepo.remove(cartItem);
      }

      res.status(200).json({
        success: true,
        message: message,
        data: quantity > 0 ? { quantity: quantity } : null,
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Function to remove item from cart (removes item completeley does not just reduce quantity)
   * @param req
   * @param res
   * @param next
   */
  removeItemFromCart = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const cartId = parseInt(req.params.cartId as string);

      if (isNaN(cartId)) {
        return next(new BadRequestError("Missing cartId"));
      }

      let cartItem = await this.cartRepo.findOne({
        where: { id: cartId, user: { id: userId } },
      });

      if (!cartItem) {
        return next(
          new BadRequestError("This item does not exist in your cart"),
        );
      }

      await this.cartRepo.remove(cartItem);

      res
        .status(200)
        .json({ success: true, message: "Deleted item from cart" });
    } catch (err) {
      next(err);
    }
  };
}
