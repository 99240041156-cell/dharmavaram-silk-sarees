import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Package, Clock, CheckCircle } from 'lucide-react'; // Make sure you have these icons or remove them if not

export const MyOrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    // 1. Get the current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      navigate('/register'); // Redirect to Register page if not logged in
      return;
    }

    // 2. Fetch their orders
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false }); // Newest first

    if (error) {
      console.error('Error fetching orders:', error);
    } else {
      setOrders(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-stone-50">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/')} className="p-2 hover:bg-stone-200 rounded-full">
            <ChevronLeft className="text-stone-600" />
          </button>
          <h1 className="font-display text-3xl text-royal-deep">My Order History</h1>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-20">Loading your royal collection...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-sm">
            <Package className="w-16 h-16 mx-auto text-stone-300 mb-4" />
            <p className="text-xl font-serif text-stone-500">You haven't placed any orders yet.</p>
            <button onClick={() => navigate('/')} className="mt-4 text-royal-gold font-bold hover:underline">
              Start Shopping
            </button>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-stone-100">
                
                {/* Order Header */}
                <div className="bg-stone-50 p-4 flex flex-wrap justify-between items-center border-b border-stone-200">
                  <div>
                    <p className="text-xs text-stone-500 uppercase font-bold">Order ID</p>
                    <p className="font-mono text-stone-700">#{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 uppercase font-bold">Date</p>
                    <p className="text-stone-700">{new Date(order.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-stone-500 uppercase font-bold">Total</p>
                    <p className="font-display font-bold text-royal-deep">₹{order.total_amount?.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                    {order.status === 'Paid' ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {order.status}
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-4">
                  <p className="text-sm text-stone-500 mb-2 font-bold">Shipping To:</p>
                  <p className="text-sm text-stone-600 mb-4 italic">{order.shipping_address}</p>
                  
                  <div className="space-y-3">
                    {/* We map through the JSON items stored in the database */}
                    {order.items && order.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-4 py-2 border-t border-stone-100 first:border-0">
                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                        <div>
                          <p className="font-display text-royal-deep font-bold">{item.name}</p>
                          <p className="text-xs text-stone-500">Qty: {item.quantity} x ₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};