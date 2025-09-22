import { useState } from 'react';
import { BaseNode } from './BaseNode';
export const CustomNumberNode = ({ id, data }) => {
  const [numberValue, setNumberValue] = useState(data?.numberValue || 0);

  return (
    <BaseNode
      id={id}
      title="Number"
      fields={[
        {
          label: 'Value:',
          value: numberValue,
          onChange: (e) => setNumberValue(+e.target.value),
          type: 'number'
        }
      ]}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-input` }, 
        { type: 'source', position: 'Right', id: `${id}-out` }  
      ]}
    />
  );
};
