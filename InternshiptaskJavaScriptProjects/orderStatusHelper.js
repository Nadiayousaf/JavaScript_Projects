function isPaid(order){
    return order.payment.status == "paid";
};

function isShipped(order){
    return order.shipping.status == "shipped";
};

function getDeliveryMessage(order){
    if (isShipped(order)){
        return "Your order has shipped. Estimated Delivery: " + order.estimatedDelivery;
    }
    else{
        return "Order has been processed.";
    }
};

function needsAttention(order){
    return (!isPaid(order)) || (!isShipped(order));
};

function createOrderSummary(order){
    return {
        id: order.id,
        customerName: order.customerName,
        paid: isPaid(order),
        shipped: isShipped(order),
        itemCount: order.items.length,
        deliveryMessage: getDeliveryMessage(order),
        needsAttention: needsAttention(order)
    };
}

const order = {
  id: 1,
  customerName: "Ali",
  payment: { status: "paid" },
  shipping: { status: "shipped" },
  estimatedDelivery: "June 30",
  items: ["Phone", "Case"]
};

console.log(createOrderSummary(order));