import type React from "react";
import { useState } from "react";

const ItemList: React.FC = () => {
  const [filter, setFilter] = useState("");
  const items: Item[] = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    
    { id: 3, name: "Orange" },
    { id: 4, name: "Mango" },
  ];

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );