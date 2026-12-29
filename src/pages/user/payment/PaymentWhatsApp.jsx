import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaWhatsapp } from "react-icons/fa";

import { getDetailOrderAction } from "../../../redux/action/user/order/getOrderAction";
import LoadingSpinner from "../../../assets/components/loading/LoadingSpinner";
import { WHATSAPP_NUMBER } from "../../../utils/features";

export const PaymentWhatsApp = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orderDetail } = useSelector((state) => state.getOrders);

  useEffect(() => {
    dispatch(getDetailOrderAction(orderId));
  }, [dispatch, orderId]);

  // Tunggu sampai data pesanan yang benar sudah dimuat
  if (String(orderDetail?.id) !== orderId) return <LoadingSpinner />;

  const total = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(orderDetail.total_amount);
  const product = orderDetail.orderDetails?.[0]?.product;
  const message = [
    "Halo Cahaya Kreativ, saya ingin melakukan pembayaran.",
    `Kode pesanan: ${orderDetail.code}`,
    `Paket: ${product?.name} (${product?.label})`,
    `Total: ${total}`,
  ].join("\n");

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-lg bg-slate-50 p-8 text-center shadow-md">
        <FaWhatsapp className="mx-auto mb-4 text-green-500" size={48} />
        <h1 className="text-2xl font-semibold text-slate-900">
          Pembayaran via WhatsApp
        </h1>
        <p className="mt-3 text-slate-600">
          Kode pesanan <strong>{orderDetail.code}</strong>, total{" "}
          <strong>{total}</strong>. Hubungi admin untuk menyelesaikan
          pembayaran.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block w-full rounded-lg bg-green-600 py-3 font-medium text-white transition-colors hover:bg-green-700"
        >
          Bayar lewat WhatsApp
        </a>
        <button
          onClick={() => navigate("/history")}
          className="mt-3 w-full cursor-pointer rounded-lg bg-slate-100 py-3 font-medium text-slate-900 transition-colors hover:bg-slate-200"
        >
          Kembali ke Riwayat Pesanan
        </button>
      </div>
    </div>
  );
};
