# Razorpay Payment Gateway Integration

## Overview
This document outlines the complete Razorpay payment gateway integration for Aluune. The integration handles UPI, Card, and Cash on Delivery (COD) payment methods.

## Integration Steps Completed

### 1. Backend Setup (PHP Files)

#### `public/api/create-razorpay-order.php`
- **Purpose**: Creates a Razorpay order on the server
- **Method**: POST
- **Request Body**:
  ```json
  {
    "orderId": "firebase_order_id",
    "amount": 999.50,
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+919876543210"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "razorpayOrderId": "order_xxxxx",
    "amount": 999.50,
    "keyId": "rzp_live_SVre9l5hwAIZwz",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "+919876543210"
  }
  ```
- **Security**: Uses Basic Auth with your Live Key ID and Secret

#### `public/api/verify-razorpay-payment.php`
- **Purpose**: Verifies the payment signature after successful payment
- **Method**: POST
- **Request Body**:
  ```json
  {
    "razorpay_order_id": "order_xxxxx",
    "razorpay_payment_id": "pay_xxxxx",
    "razorpay_signature": "signature_hash"
  }
  ```
- **Response**:
  ```json
  {
    "verified": true,
    "message": "Payment verified successfully",
    "razorpay_payment_id": "pay_xxxxx",
    "razorpay_order_id": "order_xxxxx"
  }
  ```
- **Security**: Uses HMAC-SHA256 signature verification with your Secret Key

### 2. Frontend Files

#### `src/lib/razorpay.ts`
Library functions for Razorpay integration:

- **`createRazorpayOrder()`**: Creates an order on the server
- **`openRazorpayModal()`**: Opens the Razorpay payment popup
- **`verifyPaymentSignature()`**: Verifies the payment on the server

#### `src/pages/Checkout.tsx`
- Integrated Razorpay payment with the existing checkout flow
- Auto-detects payment method (UPI/Card trigger Razorpay, COD skips payment)
- Handles success and error callbacks
- Updates order status in Firebase after payment verification

### 3. HTML Changes

#### `index.html`
Added Razorpay Checkout script to the head:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
```

## Payment Flow

### For UPI & Card Payments:
1. User fills shipping details
2. Selects UPI or Card payment method
3. Clicks "Proceed to Payment"
4. Order is created in Firebase with `status: 'pending'`
5. Backend creates a Razorpay order
6. Razorpay payment modal opens
7. User completes payment
8. Payment signature is verified on server
9. Order status is updated to `paid` in Firebase
10. User redirected to Thank You page

### For Cash on Delivery:
1. User fills shipping details
2. Selects COD as payment method
3. Clicks "Place Order"
4. Order is created in Firebase with `status: 'pending'`
5. Email notifications are sent
6. User redirected to Thank You page

## API Credentials

Your Live Keys (Already configured in the PHP files):
- **Key ID**: `rzp_live_SVre9l5hwAIZwz`
- **Key Secret**: `YYixdrGLLjWvZVlCmjRc9GLj`

⚠️ **IMPORTANT**: Keep the Secret Key confidential. Never expose it in frontend code.

## Testing

### Before Going Live:
1. Test UPI payment with a test UPI app (if available)
2. Test Card payment with Razorpay test cards:
   - **Authorized**: 4111 1111 1111 1111
   - **Declined**: 4444 3333 2222 1111
   - **CVV**: Any 3-digit number
   - **Expiry**: Any future date

### Testing Credentials (Test Mode):
If you want to test in test mode, replace the live keys with your test keys:
```txt
rzp_test_xxxxxx (Test Key ID)
```

To switch between test and live, update the PHP files with the corresponding keys.

## Error Handling

The implementation includes comprehensive error handling:

1. **Order Creation Errors**: User gets detailed error message
2. **Payment Modal Errors**: User can retry payment
3. **Signature Verification Errors**: Payment marked as failed
4. **Network Errors**: Graceful error handling with user-friendly messages

## Email Notifications

After successful payment:
- Customer receives order confirmation with payment details
- Admin receives order notification
- Emails include Razorpay Payment ID for reference

## Database Updates

The order document in Firebase includes:
- `razorpayPaymentId`: Payment ID from Razorpay
- `razorpayOrderId`: Order ID from Razorpay
- `paymentMethod`: 'upi', 'card', or 'cod'
- `paymentStatus`: 'pending', 'paid', or 'failed'

## Security Considerations

✅ **Implemented**:
- Payment verification using HMAC-SHA256 signature
- Secure transmission over HTTPS (your Hostinger hosting)
- Secret key only in backend PHP files
- No sensitive data exposed in frontend

✅ **Best Practices**:
- Amount is validated on the server
- Orders are created before payment
- Payment verification is mandatory
- CORS enabled for API requests

## Troubleshooting

### Issue: "Razorpay script not loaded"
**Solution**: Ensure the script tag is added to index.html and loaded before Checkout component

### Issue: "Payment verification failed"
**Solution**: Check:
1. API keys are correct in PHP files
2. Network request is being made to verify-razorpay-payment.php
3. Server has cURL enabled

### Issue: "Failed to create order"
**Solution**: Check:
1. Firebase is configured properly
2. User is authenticated
3. Cart has items
4. Server has internet access to reach Razorpay API

## API Documentation References

- [Razorpay Orders API](https://razorpay.com/docs/api/orders/)
- [Razorpay Payment Verification](https://razorpay.com/docs/payments/server-side-validation/)
- [Razorpay Checkout](https://razorpay.com/docs/checkout/web/)

## Webhook Support (Optional)

For tracking order updates, you can implement webhooks:
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Settings → Webhooks
3. Add webhook URL: `https://yourdomain.com/api/razorpay-webhook.php`
4. Subscribe to `payment.authorized` events

## Next Steps

1. **Test the payment flow** on your staging environment
2. **Verify email notifications** are working correctly
3. **Monitor Razorpay Dashboard** for transactions
4. **Set up webhook handling** (optional) for real-time updates
5. **Train your team** on handling payment-related customer issues

## Support

For Razorpay integration support:
- Email: support@razorpay.com
- Dashboard: https://dashboard.razorpay.com/

For application support:
- Check the email service configuration in `src/lib/emailService.ts`
- Verify Firebase configuration in `src/lib/firebase.ts`
- Check browser console for detailed error messages

---

**Integration Date**: 2026-03-26
**Status**: ✅ Complete & Ready for Testing
