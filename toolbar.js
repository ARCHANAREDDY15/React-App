import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div style={{ padding: '10px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      <DraggableNode type='customInput' label='Input' />
      <DraggableNode type='llm' label='LLM' />
      <DraggableNode type='customOutput' label='Output' />
      <DraggableNode type='text' label='Text' />
      <DraggableNode type='customNumber' label='Number' />
      <DraggableNode type='boolean' label='Boolean' />
      <DraggableNode type='toggle' label='Toggle' />
      <DraggableNode type='select' label='Select' />
      <DraggableNode type='multiLineText' label='MultiLine Text' />
    </div>
  );
};
