import { useStore } from './store';
export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if(!response.ok) {
        alert('Server error during pipeline parsing.');
        return;
      }

      const result = await response.json();

      alert(
        `Pipeline Analysis:\n` +
        `Number of nodes: ${result.num_nodes}\n` +
        `Number of edges: ${result.num_edges}\n` +
        `Is DAG: ${result.is_dag ? 'Yes' : 'No'}`
      );
    } catch (error) {
      alert('Error communicating with backend.');
      console.error(error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
      <button onClick={handleSubmit} 
        style={{
          backgroundColor: '#5865f2',
          color: '#fff',
          fontWeight: 'bold',
          cursor: 'pointer',
          border: 'none',
          borderRadius: '8px',
          padding: '10px 25px',
          transition: 'background-color 0.3s ease'
        }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#4752cc'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#5865f2'}
      >
        Submit
      </button>
    </div>
  );
};
