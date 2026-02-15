function isEnoughCapacity(products, containerSize){
  let total =0;
  const values = Object.values(products);
  for (const quantity of values){
    total +=quantity;
  }
  return total <=containerSize;
}