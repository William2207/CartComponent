import React from "react";
import Card from "../base/Card";
import { useCart } from "../../hooks/useCart";
import { formatNumber } from "../../utils/formatters";

const CartSummary = ({ showDetails = true }) => {
  const { total, itemCount, items } = useCart();

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Số lượng:</span>
          <span className="font-medium">{itemCount} sản phẩm</span>
        </div>

        {showDetails &&
          items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center text-sm"
            >
              <span className="text-gray-600">
                {item.name} (x{item.quantity})
              </span>
              <span>{formatNumber(item.price * item.quantity)} đ</span>
            </div>
          ))}

        <div className="border-t pt-3">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Tổng cộng:</span>
            <span className="text-lg font-bold text-blue-600">
              {formatNumber(total)} đ
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CartSummary;
