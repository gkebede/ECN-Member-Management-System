import type { Member } from './types';

export function getPaymentIncidents(member: Member) {
  let incidentIndex = 0;

  // Existing records store separate ordered lists without an incident ID on payments.
  return (member.payments ?? []).map(payment =>
    payment.paymentRecurringType?.trim().toLowerCase() === 'incident'
      ? member.incidents?.[incidentIndex++]
      : undefined
  );
}
