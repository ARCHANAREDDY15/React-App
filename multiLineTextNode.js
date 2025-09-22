import { useState } from 'react';
import { BaseNode } from './BaseNode';
export const MultiLineTextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');

  return (
    <BaseNode
      id={id}
      title="MultiLine Text"
      fields={[
        {
          label: 'Text:',
          value: text,
          onChange: (e) => setText(e.target.value),
          type: 'textarea',
          style: { minHeight: 80, width: '100%' }
        }
      ]}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-input` },
        { type: 'source', position: 'Right', id: `${id}-out` }
      ]}
    />
  );
};
