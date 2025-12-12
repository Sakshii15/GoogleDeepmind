import React, { useState } from 'react';
import './PaymentPage.css';

function PaymentPage({ orderData, platform, onBack, onPaymentSuccess }) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [showUPIInput, setShowUPIInput] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [showCardInput, setShowCardInput] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const getPlatformColor = (platform) => {
    const colors = {
      blinkit: '#f8cb46',
      instamart: '#fc8019',
      zepto: '#e11d74',
      bigbasket: '#84c225'
    };
    return colors[platform] || '#667eea';
  };

  const getPlatformLogo = (platform) => {
    const logos = {
      blinkit: '🟡',
      instamart: '🟠',
      zepto: '🔴',
      bigbasket: '🟢'
    };
    return logos[platform] || '🛒';
  };

  const paymentMethods = [
    {
      id: 'phonepe',
      name: 'PhonePe',
      icon: '📱',
      color: '#5f259f',
      description: 'Pay using PhonePe UPI'
    },
    {
      id: 'googlepay',
      name: 'Google Pay',
      icon: '💳',
      color: '#4285f4',
      description: 'Pay using Google Pay'
    },
    {
      id: 'paytm',
      name: 'Paytm',
      icon: '💵',
      color: '#00baf2',
      description: 'Pay using Paytm Wallet/UPI'
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: '🔗',
      color: '#6c5ce7',
      description: 'Pay using any UPI app'
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: '💳',
      color: '#2d3436',
      description: 'Visa, Mastercard, RuPay'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: '🏦',
      color: '#0984e3',
      description: 'Pay using your bank account'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      color: '#00b894',
      description: 'Pay when you receive'
    }
  ];

  const banks = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Kotak Mahindra Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'Union Bank of India',
    'Indian Bank'
  ];

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
    setShowUPIInput(methodId === 'upi' || methodId === 'phonepe' || methodId === 'googlepay' || methodId === 'paytm');
    setShowCardInput(methodId === 'card');
  };

  const handlePayNow = async () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }

    if (selectedPaymentMethod === 'cod') {
      // COD doesn't need validation
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        if (onPaymentSuccess) {
          onPaymentSuccess({
            method: 'Cash on Delivery',
            orderId: `ORD${Date.now()}`,
            status: 'success'
          });
        }
      }, 2000);
      return;
    }

    if (showUPIInput && !upiId.trim()) {
      alert('Please enter your UPI ID');
      return;
    }

    if (showCardInput) {
      if (!cardNumber || !cardName || !cardExpiry || !cardCVV) {
        alert('Please fill all card details');
        return;
      }
      if (cardNumber.replace(/\s/g, '').length < 16) {
        alert('Please enter a valid card number');
        return;
      }
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      if (onPaymentSuccess) {
        onPaymentSuccess({
          method: paymentMethods.find(m => m.id === selectedPaymentMethod)?.name || 'Payment',
          orderId: `ORD${Date.now()}`,
          status: 'success',
          transactionId: `TXN${Date.now()}`
        });
      }
    }, 3000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        {/* Header */}
        <div className="payment-header">
          <button className="back-btn" onClick={onBack}>
            ← Back
          </button>
          <h2>Payment</h2>
          <div className="platform-badge-header">
            <span className="platform-logo-small">{getPlatformLogo(platform)}</span>
            <span className="platform-name-small">{platform?.charAt(0).toUpperCase() + platform?.slice(1)}</span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary-card">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items ({orderData?.totalQuantity || 0})</span>
            <span>₹{orderData?.platformTotals?.[platform]?.subtotal || '0.00'}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>₹{orderData?.platformTotals?.[platform]?.deliveryFee || '0.00'}</span>
          </div>
          {parseFloat(orderData?.platformTotals?.[platform]?.couponDiscount || 0) > 0 && (
            <div className="summary-row discount">
              <span>Coupon Discount</span>
              <span>-₹{orderData?.platformTotals?.[platform]?.couponDiscount}</span>
            </div>
          )}
          {parseFloat(orderData?.platformTotals?.[platform]?.bankDiscount || 0) > 0 && (
            <div className="summary-row discount">
              <span>Bank Offer</span>
              <span>-₹{orderData?.platformTotals?.[platform]?.bankDiscount}</span>
            </div>
          )}
          <div className="summary-total">
            <span>Total Amount</span>
            <span className="total-amount">₹{orderData?.platformTotals?.[platform]?.total || '0.00'}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="payment-methods-section">
          <h3>Select Payment Method</h3>
          <div className="payment-methods-grid">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`payment-method-card ${selectedPaymentMethod === method.id ? 'selected' : ''}`}
                onClick={() => handlePaymentMethodSelect(method.id)}
                style={{
                  borderColor: selectedPaymentMethod === method.id ? method.color : '#e5e7eb',
                  backgroundColor: selectedPaymentMethod === method.id ? `${method.color}10` : 'white'
                }}
              >
                <div className="payment-method-icon" style={{ color: method.color }}>
                  {method.icon}
                </div>
                <div className="payment-method-info">
                  <div className="payment-method-name">{method.name}</div>
                  <div className="payment-method-desc">{method.description}</div>
                </div>
                <div className="payment-radio">
                  <div
                    className={`radio-circle ${selectedPaymentMethod === method.id ? 'checked' : ''}`}
                    style={{ borderColor: method.color }}
                  >
                    {selectedPaymentMethod === method.id && (
                      <div className="radio-inner" style={{ backgroundColor: method.color }}></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* UPI Input */}
        {showUPIInput && (
          <div className="payment-input-section">
            <label>Enter UPI ID</label>
            <input
              type="text"
              placeholder="yourname@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="payment-input"
            />
            <small>Enter your UPI ID (e.g., yourname@paytm, yourname@ybl)</small>
          </div>
        )}

        {/* Card Input */}
        {showCardInput && (
          <div className="card-input-section">
            <div className="payment-input-group">
              <label>Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                className="payment-input"
                maxLength="19"
              />
            </div>
            <div className="payment-input-group">
              <label>Cardholder Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="payment-input"
              />
            </div>
            <div className="card-details-row">
              <div className="payment-input-group">
                <label>Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  className="payment-input"
                  maxLength="5"
                />
              </div>
              <div className="payment-input-group">
                <label>CVV</label>
                <input
                  type="password"
                  placeholder="123"
                  value={cardCVV}
                  onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').substring(0, 3))}
                  className="payment-input"
                  maxLength="3"
                />
              </div>
            </div>
          </div>
        )}

        {/* Net Banking Selection */}
        {selectedPaymentMethod === 'netbanking' && (
          <div className="netbanking-section">
            <label>Select Bank</label>
            <select className="bank-select">
              <option value="">Choose your bank</option>
              {banks.map((bank, index) => (
                <option key={index} value={bank}>{bank}</option>
              ))}
            </select>
          </div>
        )}

        {/* Pay Now Button */}
        <button
          className={`pay-now-btn ${isProcessing ? 'processing' : ''}`}
          onClick={handlePayNow}
          disabled={isProcessing || !selectedPaymentMethod}
          style={{ backgroundColor: getPlatformColor(platform) }}
        >
          {isProcessing ? (
            <>
              <span className="spinner"></span>
              Processing...
            </>
          ) : (
            `Pay ₹${orderData?.platformTotals?.[platform]?.total || '0.00'}`
          )}
        </button>

        {/* Security Note */}
        <div className="security-note">
          <span className="lock-icon">🔒</span>
          <span>Your payment is secured with 256-bit SSL encryption</span>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;

