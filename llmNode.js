import { BaseNode } from './BaseNode';
export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      children={<div>This is a LLM.</div>}
      handles={[
        { type: 'target', position: 'Left', id: `${id}-system`, style: { top: '33%' } },
        { type: 'target', position: 'Left', id: `${id}-prompt`, style: { top: '66%' } },
        { type: 'source', position: 'Right', id: `${id}-response` }
      ]}
    />
  );
};
