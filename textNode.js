import { useState, useEffect } from 'react';
import { BaseNode } from './BaseNode';

const variableRegex = /\{\{([a-zA-Z_][\w]*)\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([
    { type: 'source', position: 'Right', id: `${id}-output` }
  ]);
  const [nodeHeight, setNodeHeight] = useState(80);
  const [nodeWidth, setNodeWidth] = useState(200);

  useEffect(() => {
    const vars = new Set();
    let match;
    while ((match = variableRegex.exec(currText)) !== null) {
      vars.add(match[1]);
    }

    const variablesCount = vars.size;
    const totalHandles = variablesCount; 
    
    const padding = 20; 
    const usableHeight = nodeHeight - 2 * padding;

    let variableHandles = [...vars].map((variable, index) => {
      const topPercent = ((index + 1) / (totalHandles + 1)) * 100;

      return {
        type: 'target',
        position: 'Left',
        id: `${id}-var-${variable}`,
        style: { top: `${topPercent}%`, transform: 'translateY(-50%)' }
      }
    });

    setHandles([...variableHandles, { type: 'source', position: 'Right', id: `${id}-output` }]);

    const baseWidth = 200;
    const baseHeight = 80;
    const maxWidth = 400;
    const maxHeight = 300;

    const newWidth = Math.min(maxWidth, baseWidth + currText.length * 6);

    const baseTextHeight = baseHeight + Math.floor(currText.length / 30) * 20;
    const minHeightForVars = 40 + variablesCount * 20;
    const newHeight = Math.min(maxHeight, Math.max(baseTextHeight, minHeightForVars));

    setNodeWidth(newWidth);
    setNodeHeight(newHeight);
  }, [currText, id, nodeHeight]);

  return (
    <BaseNode
      id={id}
      title="Text"
      fields={[
        {
          label: 'Text:',
          value: currText,
          onChange: (e) => setCurrText(e.target.value),
          style: { width: nodeWidth - 40, boxSizing: 'border-box' }
        }
      ]}
      handles={handles}
      style={{ width: nodeWidth, height: nodeHeight, position: 'relative' }}
    />
  );
};
