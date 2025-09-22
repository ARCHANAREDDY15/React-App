import { Handle, Position } from 'reactflow';
export const BaseNode = ({
  id,
  title,
  fields = [],
  handles = [],
  children,
  style = {},
  footer = null
}) => {
  return (
    <div
      style={{
        minWidth: 200,
        minHeight: 80,
        border: '1px solid #3F3F3F',
        borderRadius: '8px',
        background: '#222735',
        color: '#FFF',
        padding: '10px',
        ...style
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 15 }}>{title}</div>

      {fields.length > 0 && (
        <div style={{ margin: '10px 0' }}>
          {fields.map(
            ({
              label,
              value,
              onChange,
              type = 'text',
              options = [],
              ...rest
            }) =>
              type === 'select' ? (
                <label key={label} style={{ marginRight: 8 }}>
                  {label}
                  <select value={value} onChange={onChange} {...rest}>
                    {options.map((opt) => (
                      <option value={opt} key={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label key={label} style={{ marginRight: 8 }}>
                  {label}
                  <input
                    value={value}
                    type={type}
                    onChange={onChange}
                    style={{ marginLeft: 6 }}
                    {...rest}
                  />
                </label>
              )
          )}
        </div>
      )}

      {children}

      {handles.map(
        ({
          type,
          position,
          id: handleId,
          style: handleStyle,
          ...rest
        }) => (
          <Handle
            key={handleId}
            type={type}
            position={Position[position] || position}
            id={handleId}
            style={handleStyle}
            {...rest}
          />
        )
      )}

      {footer}
    </div>
  );
};
