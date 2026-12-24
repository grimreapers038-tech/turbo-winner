'use client';

import { useEffect } from 'react';
import { useVisitorData } from '@fingerprint/react';

const wrapStyle = {
  fontSize: 11,
  color: '#64748b',
  textAlign: 'center',
  lineHeight: 1.6,
};

export default function VisitorBadge() {
  const { data, error } = useVisitorData();

  const visitorId = data?.visitor_id;
  const eventId = data?.event_id;

  useEffect(() => {
    if (visitorId) {
      console.log('Fingerprint visitor_id:', visitorId);
      console.log('Fingerprint event_id:', eventId);
    }
  }, [visitorId, eventId]);

  let status = 'identifying visitor…';
  if (error) status = 'visitor identification unavailable';
  else if (visitorId) status = `visitor_id: ${visitorId}`;

  return (
    <p style={wrapStyle} data-testid="visitor-status" data-visitor-id={visitorId || ''}>
      {status}
      {visitorId ? <span style={{ display: 'block' }}>event_id: {eventId}</span> : null}
    </p>
  );
}
