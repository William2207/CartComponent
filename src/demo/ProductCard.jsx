import React from "react";
import { Plus } from "lucide-react";
import { Card, Button } from "../lib/components/base";
import { useCart } from "../lib/hooks/useCart";
import { formatNumber } from "../lib/utils/formatters";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  return (
    <Card hover className="p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-xl font-bold text-blue-600">
          {formatNumber(product.price)} đ
        </span>
        <Button onClick={() => addItem(product)} icon={<Plus size={16} />}>
          Thêm vào giỏ
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
