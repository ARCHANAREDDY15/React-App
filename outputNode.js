import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      fields={[
        { label: 'Name:', value: currName, onChange: (e) => setCurrName(e.target.value) },
        { label: 'Type:', value: outputType, onChange: (e) => setOutputType(e.target.value), type: 'select', options: ['Text', 'Image'] }
      ]}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-value` }
      ]}
    />
  );
};
