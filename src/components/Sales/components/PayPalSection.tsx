import React from 'react';
import { PayPalButtons } from '@paypal/react-paypal-js';

type PayPalButtonProps = React.ComponentProps<typeof PayPalButtons>;

interface PayPalSectionProps {
  createOrder: PayPalButtonProps['createOrder'];
  onApprove: PayPalButtonProps['onApprove'];
  onCancel: PayPalButtonProps['onCancel'];
  onError: PayPalButtonProps['onError'];
}

export const PayPalSection: React.FC<PayPalSectionProps> = ({
  createOrder,
  onApprove,
  onCancel,
  onError,
}) => {
  return (
    <PayPalButtons
      style={{
        layout: 'horizontal',
      }}
      createOrder={createOrder}
      onApprove={onApprove}
      onCancel={onCancel}
      onError={onError}
    />
  );
};
