import { useState } from 'react';
import { BaseNode } from './BaseNode';
export const ToggleNode = ({ id, data }) => {
  const [enabled, setEnabled] = useState(data?.enabled || false);

  return (
    <BaseNode
      id={id}
      title="Toggle"
      fields={[
        {
          label: 'Enabled:',
          value: enabled,
          onChange: (e) => setEnabled(e.target.checked),
          type: 'checkbox'
        }
      ]}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-input` },
        { type: 'source', position: 'Right', id: `${id}-out` }
      ]}
    />
  );
};
