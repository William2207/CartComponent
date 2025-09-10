import React from "react";
import { ShoppingCart } from "lucide-react";
import  Button  from "../base/Button";
import  Modal  from "../base/Modal";
import { useCart } from "../../hooks/useCart";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const CartModal = ({ isOpen, onClose }) => {
  const { items, clearCart, itemCount } = useCart();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Giỏ hàng (${itemCount} sản phẩm)`}
      size="lg"
    >
      <div className="space-y-6">
        {items.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500">Giỏ hàng trống</p>
          </div>
        ) : (
          <>
            <div className="max-h-96 overflow-y-auto">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <CartSummary />

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={clearCart}
                className="flex-1"
              >
                Xóa tất cả
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={() =>
                  alert("Chức năng thanh toán đang được phát triển!")
                }
              >
                Thanh toán
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default CartModal;
