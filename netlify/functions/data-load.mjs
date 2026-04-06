import { getStore } from '@netlify/blobs';

export default async (req) => {
  try {
    const store = getStore({ name: 'mantenimiento-data', consistency: 'strong' });

    const [history, ops, staff, finance, budget] = await Promise.all([
      store.get('dashboard_history', { type: 'json' }),
      store.get('ops_data', { type: 'json' }),
      store.get('staff_data', { type: 'json' }),
      store.get('finance_data', { type: 'json' }),
      store.get('budget_data', { type: 'json' }),
    ]);

    return Response.json({
      dashboard_history: history || [],
      ops_data: ops || [],
      staff_data: staff || [],
      finance_data: finance || [],
      budget_data: budget || [],
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
};

export const config = {
  path: '/api/data-load',
  method: ['GET'],
};
