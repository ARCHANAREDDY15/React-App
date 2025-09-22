import { useState } from 'react';
import { BaseNode } from './BaseNode';
export const SelectNode = ({ id, data }) => {
  const [selectedOption, setSelectedOption] = useState(data?.selectedOption || 'Option1');

  return (
    <BaseNode
      id={id}
      title="Select"
      fields={[
        {
          label: 'Option:',
          value: selectedOption,
          onChange: (e) => setSelectedOption(e.target.value),
          type: 'select',
          options: ['Option1', 'Option2', 'Option3']
        }
      ]}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-input` },
        { type: 'source', position: 'Right', id: `${id}-out` }
      ]}
    />
  );
};
