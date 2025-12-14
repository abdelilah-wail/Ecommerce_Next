"use client";

import { useRouter } from "next/navigation";
import { MY_ORDERS_QUERYResult } from "@/sanity.types";
import { TableBody, TableCell, TableRow } from "./ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import PriceFormatter from "./PriceFormatter";
import { format } from "date-fns";
import { X } from "lucide-react";
import { useState } from "react";
import OrderDetailDialog from "./OrderDetailDialog";
import toast from "react-hot-toast";

interface OrdersProps {
    orders: MY_ORDERS_QUERYResult;
}

const OrdersComponent = ({ orders }: OrdersProps) => {
    const [selectedOrder, setSelectedOrder] = useState<MY_ORDERS_QUERYResult[number] | null>(null);
    const router = useRouter();

    const handleDelete = async (id: string) => {
        console.log("Deleting order with ID:", id); // Check the id
        const ok = confirm("Are you sure you want to delete this order?");
        if (!ok) return;

        const toastId = toast.loading("Deleting order...");

        try {
            const res = await fetch(`/api/orders/${id}`, { method: "DELETE" });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                const msg = (data && data.message) || "Failed to delete order";
                throw new Error(msg);
            }

            toast.success("Order deleted", { id: toastId });
            router.refresh();
        } catch (error) {
            console.error("Delete error:", error);
            toast.error("Could not delete order", { id: toastId });
        }
    };


    return (
        <>
            <TableBody>
                <TooltipProvider>
                    {orders.map((order) => (
                        <Tooltip key={order._id}>
                            <TooltipTrigger asChild>
                                <TableRow className="cursor-pointer hover:bg-gray-100 h-12" onClick={() => setSelectedOrder(order)}>
                                    <TableCell className="font-medium">{order.orderNumber?.slice(-10) ?? "N/A"}...</TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        {order.orderDate && format(new Date(order.orderDate), "dd/MM/yyyy")}
                                    </TableCell>
                                    <TableCell>{order.customerName}</TableCell>
                                    <TableCell className="hidden sm:table-cell">{order.email}</TableCell>
                                    <TableCell>
                                        <PriceFormatter amount={order.totalPrice} className="text-black font-medium" />
                                    </TableCell>
                                    <TableCell>
                                        {order.status && (
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        {order.invoice && <p className="font-medium line-clamp-1">{order.invoice.number || "----"}</p>}
                                    </TableCell>
                                    <TableCell
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(order._id);
                                        }}
                                        className="flex items-center justify-center group"
                                    >
                                        <X size={20} className="group-hover:text-shop_dark_green hoverEffect" />
                                    </TableCell>
                                </TableRow>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Click to see order details</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </TooltipProvider>
            </TableBody>
            <OrderDetailDialog order={selectedOrder} isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} />
        </>
    );
};

export default OrdersComponent;
