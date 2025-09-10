import React from "react";
import { Plus, Minus, Trash2, Package } from "lucide-react";
import  Button  from "../base/Button";
import { useCart } from "../../hooks/useCart";
import { formatNumber } from "../../utils/formatters";

const CartItem = ({ item, showControls = true }) => {
  const { updateQuantity, removeItem } = useCart();

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(item.id);
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0">
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded-lg"
        />
      ) : (
        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
          <Package size={24} className="text-gray-400" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 truncate">{item.name}</h4>
        {item.description && (
          <p className="text-sm text-gray-500 truncate">{item.description}</p>
        )}
        <p className="font-semibold text-blue-600">
          {formatNumber(item.price)} đ
        </p>
      </div>

      {showControls && (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            icon={<Minus size={16} />}
          />
          <span className="mx-2 min-w-[2rem] text-center">{item.quantity}</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            icon={<Plus size={16} />}
          />
          <Button
            variant="danger"
            size="sm"
            onClick={() => removeItem(item.id)}
            icon={<Trash2 size={16} />}
          />
        </div>
      )}
    </div>
  );
};

export default CartItem;
