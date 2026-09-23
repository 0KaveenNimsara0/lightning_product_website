import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useBag } from '../context/BagContext';

export const BagDrawer: React.FC = () => {
  const { items, isOpen, closeBag, removeItem, updateQuantity, subtotal, clearBag } = useBag();
  const [showOrderPreview, setShowOrderPreview] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => {
          setShowOrderPreview(false);
          closeBag();
        }}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#161816] border-l border-[rgba(243,237,226,0.1)] text-[#F3EDE2] shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-[rgba(243,237,226,0.08)] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="font-display tracking-[0.2em] text-sm uppercase font-semibold">
                Shopping Bag
              </span>
              <span className="font-mono text-xs text-[#DDBA87] bg-[#1B1D1B] px-2 py-0.5 border border-[rgba(243,237,226,0.08)]">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={closeBag}
              className="p-1 text-[#B7B3AB] hover:text-[#F3EDE2] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDBA87]"
              aria-label="Close bag drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                <div className="w-16 h-16 rounded-full border border-[rgba(243,237,226,0.1)] flex items-center justify-center text-[#7A7771]">
                  <X className="w-6 h-6 stroke-[1]" />
                </div>
                <h3 className="font-display text-base tracking-widest uppercase text-[#F3EDE2]">
                  Your Bag is Empty
                </h3>
                <p className="text-xs text-[#B7B3AB] max-w-xs font-light leading-relaxed">
                  Quiet spaces begin with intentional curation. Discover our sculptural lighting pieces to select an edition.
                </p>
                <button
                  onClick={closeBag}
                  className="mt-4 px-6 py-2.5 text-xs uppercase tracking-[0.18em] border border-[#DDBA87] text-[#DDBA87] hover:bg-[#DDBA87] hover:text-[#101110] transition-colors"
                >
                  Return to Collection
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[rgba(243,237,226,0.06)]">
                {items.map(item => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-[#101110] border border-[rgba(243,237,226,0.08)] overflow-hidden shrink-0">
                      <img
                        src={item.finish.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-display text-sm font-medium tracking-wider text-[#F3EDE2]">
                            {item.product.name}
                          </h4>
                          <span className="font-mono text-xs text-[#F3EDE2]">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#B7B3AB] mt-0.5">
                          Finish: <span className="text-[#DDBA87]">{item.finish.name}</span>
                        </p>
                      </div>

                      {/* Quantity & remove controls */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-[rgba(243,237,226,0.12)] bg-[#101110]">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-[#DDBA87] text-[#B7B3AB] transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 font-mono text-xs text-[#F3EDE2]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-[#DDBA87] text-[#B7B3AB] transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[11px] text-[#7A7771] hover:text-red-400 flex items-center gap-1 transition-colors"
                          aria-label={`Remove ${item.product.name} from bag`}
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Subtotal and Actions */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[rgba(243,237,226,0.08)] bg-[#121412] space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs tracking-wider uppercase text-[#B7B3AB]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#F3EDE2] text-sm">
                    ${subtotal.toLocaleString()} USD
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px] text-[#7A7771]">
                  <span>White Glove Delivery</span>
                  <span>Calculated at preview</span>
                </div>
              </div>

              <button
                onClick={() => setShowOrderPreview(true)}
                className="w-full py-3.5 bg-[#DDBA87] text-[#101110] font-display text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#F3EDE2] transition-colors flex items-center justify-center gap-2"
              >
                <span>Preview Order</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-[#7A7771] font-mono">
                NON-COMMERCIAL CONCEPT • NO PAYMENT DETAILS REQUIRED
              </p>
            </div>
          )}

          {/* Order Preview Modal / Overlay inside drawer */}
          {showOrderPreview && (
            <div className="absolute inset-0 bg-[#141614] z-20 p-6 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[rgba(243,237,226,0.08)] pb-4">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#DDBA87]" />
                    <h4 className="font-display text-sm uppercase tracking-widest text-[#F3EDE2]">
                      Order Specification Summary
                    </h4>
                  </div>
                  <button
                    onClick={() => setShowOrderPreview(false)}
                    className="p-1 text-[#B7B3AB] hover:text-[#F3EDE2]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-[#1B1D1B] p-4 border border-[rgba(243,237,226,0.08)] text-xs text-[#B7B3AB] space-y-2">
                  <p className="font-medium text-[#F3EDE2] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#DDBA87]" /> Concept Demonstration Only
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    This website is an open-source concept showcase for NOCTRA. No financial transactions, card details, or physical shipments will occur. Your curated selections are stored strictly inside your browser’s local storage.
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-wider text-[#7A7771] font-mono">
                    Manifest Selection
                  </span>
                  <div className="space-y-2 border-t border-[rgba(243,237,226,0.06)] pt-2">
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between text-xs py-1 border-b border-[rgba(243,237,226,0.04)]">
                        <div>
                          <div className="text-[#F3EDE2] font-medium">{item.product.name} (×{item.quantity})</div>
                          <div className="text-[11px] text-[#DDBA87]">{item.finish.name}</div>
                        </div>
                        <div className="font-mono text-[#F3EDE2]">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-between font-mono text-sm border-t border-[rgba(243,237,226,0.12)]">
                    <span className="text-[#B7B3AB] uppercase">Demonstration Total</span>
                    <span className="text-[#DDBA87] font-semibold">${subtotal.toLocaleString()} USD</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  onClick={() => {
                    clearBag();
                    setShowOrderPreview(false);
                    closeBag();
                  }}
                  className="w-full py-3 border border-[#DDBA87]/50 text-[#DDBA87] hover:bg-[#DDBA87] hover:text-[#101110] transition-colors text-xs uppercase tracking-[0.2em]"
                >
                  Clear Bag & Conclude Demo
                </button>
                <button
                  onClick={() => setShowOrderPreview(false)}
                  className="w-full py-2.5 text-xs uppercase tracking-wider text-[#B7B3AB] hover:text-[#F3EDE2]"
                >
                  Return to Bag
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
