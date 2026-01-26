import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

interface OrderItem { name: string; quantity: number; price: number }
interface Order { id: string; order_number?: string; total_amount: number; status: string; created_at: string; items: OrderItem[]; delivery_address?: string }

export default function OrdersPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    if (!user) return;
    let mounted = true;
    (async () => {
      try {
        // Try to find customer by email
        const { data: customers } = await supabase.from('customers').select('*').eq('email', user.email).limit(1);
        const customer = (customers && customers[0]) || null;
        if (!customer) {
          if (mounted) setOrders([]);
          return;
        }

        const { data: orderRows } = await supabase.from('orders').select('*, order_items(*)').eq('customer_id', customer.id).order('created_at', { ascending: false });
        if (!mounted) return;
        if (!orderRows) {
          setOrders([]);
          return;
        }

        const mapped = (orderRows as any[]).map((o) => ({
          id: o.id,
          order_number: o.id?.toString().slice(0,8).toUpperCase(),
          total_amount: Number(o.total_amount),
          status: o.status || 'pending',
          created_at: o.created_at,
          items: (o.order_items || []).map((it: any) => ({ name: it.product_name || 'Item', quantity: it.quantity, price: Number(it.price_at_time) })) ,
          delivery_address: o.delivery_address
        } as Order));

        setOrders(mapped);
      } catch (err) {
        console.error(err);
        setOrders([]);
      }
    })();

    return () => { mounted = false };
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Please log in</h2>
          <p className="text-gray-600 mt-2">You need to be signed in to view your orders.</p>
          <div className="mt-6">
            <button onClick={() => navigate('/login')} className="bg-red-600 text-white px-6 py-3 rounded-full">Go to Login</button>
          </div>
        </div>
      </div>
    );
  }

  if (orders === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div>Loading your orders...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-3">No orders yet</h2>
          <p className="text-gray-600 mb-6">You haven't placed any orders yet. Start shopping our delicious items!</p>
          <div className="flex gap-4 justify-center">
            <button onClick={() => navigate('/catalog')} className="bg-red-600 text-white px-6 py-3 rounded-full">Browse Products</button>
            <button onClick={() => navigate('/')} className="border border-red-600 text-red-600 px-6 py-3 rounded-full">Back Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-gray-50 p-6 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-600">Order #{o.order_number}</p>
                  <p className="text-lg font-semibold text-gray-900">{o.items.length} item{o.items.length>1?'s':''} — ${o.total_amount.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{new Date(o.created_at).toLocaleString()}</p>
                  <p className="mt-2 px-3 py-1 rounded-full text-sm font-semibold bg-yellow-50 text-yellow-800">{o.status}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  {o.items.map((it, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                      <div>
                        <p className="font-medium">{it.name}</p>
                        <p className="text-sm text-gray-600">Qty: {it.quantity}</p>
                      </div>
                      <div className="font-semibold text-gray-900">${(it.price * it.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-sm text-gray-600">Delivery</p>
                  <p className="font-medium">{o.delivery_address || 'Pickup / Not provided'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
