import React from 'react';

export default function DataTable({ columns, data, actions }) {
  return (
    <table className="w-full table-auto border-collapse border">
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key} className="border px-4 py-2">{col.label}</th>
          ))}
          {actions && <th className="border px-4 py-2">Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.id}>
            {columns.map(col => (
              <td key={col.key} className="border px-4 py-2">{item[col.key]}</td>
            ))}
            {actions && (
              <td className="border px-4 py-2">
                {actions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => action.onClick(item)}
                    className={`${action.color} text-white px-2 py-1 mr-2 rounded`}
                  >
                    {action.label}
                  </button>
                ))}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
