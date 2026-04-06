import { getStore } from '@netlify/blobs';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const body = await req.json();
    const { storeKey, data } = body;

    const validKeys = ['dashboard_history', 'ops_data', 'staff_data', 'finance_data', 'budget_data'];
    if (!validKeys.includes(storeKey)) {
      return Response.json({ error: 'Invalid store key' }, { status: 400 });
    }

    const store = getStore({ name: 'mantenimiento-data', consistency: 'strong' });
    await store.setJSON(storeKey, data);

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
};

export const config = {
  path: '/api/data-save',
  method: ['POST'],
};
