import { useState } from 'react';
import { BaseNode } from './BaseNode';
export const BooleanNode = ({ id, data }) => {
  const [boolValue, setBoolValue] = useState(data?.boolValue || false);

  return (
    <BaseNode
      id={id}
      title="Boolean"
      fields={[
        {
          label: 'Value:',
          value: boolValue,
          onChange: (e) => setBoolValue(e.target.checked),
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
