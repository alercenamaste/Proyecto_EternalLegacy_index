export interface PaymentRegisterPayload {
  email: string;
  transactionId: string;
  amount: string;
  fecha: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  amount: string;
  responseData: unknown;
}
